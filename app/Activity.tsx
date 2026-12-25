import { cache } from "react";
type ContributionLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";

type ContributionDay = {
  date: string;
  weekday: number;
  contributionCount: number;
  contributionLevel: ContributionLevel;
};

type ContributionWeek = {
  contributionDays: ContributionDay[];
};

type GitHubResponse = {
  data?: {
    user: {
      login: string;
      url: string;

      repositories: {
        totalCount: number;
      };

      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number;
          weeks: ContributionWeek[];
        };
      };
    } | null;

    mergedPullRequests: {
      issueCount: number;
    };
  };

  errors?: {
    message: string;
  }[];
};

/* =========================================================
   01. GITHUB CONFIGURATION
   ========================================================= */

const username =
  process.env.GITHUB_USERNAME || "Sulagna2005";

const profileUrl = `https://github.com/${username}`;

const contributionLevels: Record<ContributionLevel, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

/* =========================================================
   02. GITHUB GRAPHQL QUERY
   ========================================================= */

const query = `
  query PortfolioActivity(
    $username: String!
    $mergedQuery: String!
  ) {
    user(login: $username) {
      login
      url

      repositories(
        privacy: PUBLIC
        ownerAffiliations: OWNER
      ) {
        totalCount
      }

      contributionsCollection {
        contributionCalendar {
          totalContributions

          weeks {
            contributionDays {
              date
              weekday
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }

    mergedPullRequests: search(
      query: $mergedQuery
      type: ISSUE
    ) {
      issueCount
    }
  }
`;

/* =========================================================
   03. FETCH GITHUB ACTIVITY
   ========================================================= */

export const getGitHubActivity = cache(async function getGitHubActivity() {
  const token = process.env.GITHUB_TOKEN;

  if (!token) {
    console.error("GITHUB_TOKEN is missing.");
    return null;
  }

  try {
    const response = await fetch(
      "https://api.github.com/graphql",
      {
        method: "POST",

        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },

        body: JSON.stringify({
          query,

          variables: {
            username,

            mergedQuery:
              `is:pr is:merged is:public author:${username}`,
          },
        }),

        next: {
          revalidate: 60,
        },

        signal: AbortSignal.timeout(10000),
      }
    );

    if (!response.ok) {
      console.error(
        "GitHub API request failed:",
        response.status
      );

      return null;
    }

    const result: GitHubResponse = await response.json();

    if (result.errors?.length || !result.data?.user) {
      console.error(
        "GitHub GraphQL error:",
        result.errors?.map((error) => error.message)
      );

      return null;
    }

    const user = result.data.user;

    const calendar =
      user.contributionsCollection.contributionCalendar;

    if (!calendar.weeks.length) {
      return null;
    }

    return {
      username: user.login,
      url: user.url,

      contributions: calendar.totalContributions,
      repositories: user.repositories.totalCount,

      mergedPullRequests:
        result.data.mergedPullRequests.issueCount,

      weeks: calendar.weeks,
    };
  } catch (error) {
    console.error(
      "Unable to fetch GitHub activity:",
      error
    );

    return null;
  }
});

/* =========================================================
   04. DATE FORMATTING
   ========================================================= */

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

function formatMonth(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

/* =========================================================
   05. GENERATE MONTH LABELS
   ========================================================= */

function getMonthLabels(weeks: ContributionWeek[]) {
  const labels: {
    month: string;
    column: number;
  }[] = [];

  let previousMonth = "";

  weeks.forEach((week, index) => {
    const firstDay = week.contributionDays[0];

    if (!firstDay) return;

    const month = formatMonth(firstDay.date);

    if (month !== previousMonth) {
      const previousLabel = labels[labels.length - 1];

      if (
        (!previousLabel ||
          index + 1 - previousLabel.column >= 3) &&
        index < weeks.length - 1
      ) {
        labels.push({
          month,
          column: index + 1,
        });
      }

      previousMonth = month;
    }
  });

  return labels;
}

/* =========================================================
   06. GITHUB ACTIVITY COMPONENT
   ========================================================= */

export default async function Activity() {
  const activity = await getGitHubActivity();

  /* Fallback if GitHub is unavailable */

  if (!activity) {
    return (
      <div className="github-fallback">
        <p>
          GitHub activity is temporarily unavailable.
        </p>

        <a
          className="link"
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          View GitHub Profile ↗
        </a>
      </div>
    );
  }

  const {
    weeks,
    contributions,
    repositories,
    mergedPullRequests,
  } = activity;

  const days = weeks.flatMap(
    (week) => week.contributionDays
  );

  const firstDate = days[0]?.date;
  const lastDate = days[days.length - 1]?.date;

  const monthLabels = getMonthLabels(weeks);

  const calendarColumns =
    `repeat(${weeks.length}, minmax(0, 1fr))`;

  /* GitHub statistics */

  const statistics = [
    {
      value: contributions,
      title: "Contributions",
      subtitle: "Last 12 months ↗",
      href: `${activity.url}?tab=overview`,
    },
    {
      value: repositories,
      title: "Public repositories",
      subtitle: "View repositories ↗",
      href: `${activity.url}?tab=repositories`,
    },
    {
      value: mergedPullRequests,
      title: "Merged pull requests",
      subtitle: "Public · All time ↗",
      href: `https://github.com/search?q=${encodeURIComponent(
        `is:pr is:merged is:public author:${activity.username}`
      )}&type=pullrequests`,
    },
  ];

  return (
    <div className="github-activity">

      {/* =================================================
          PROFILE HEADER
          ================================================= */}

      <div className="github-header">
        <div className="github-profile">
          <span>GitHub Contributions</span>

          <span
            className="github-separator"
            aria-hidden="true"
          >
            •
          </span>

          <a
            href={activity.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            @{activity.username} ↗
          </a>
        </div>

        <span className="github-period">
          Last 12 months
        </span>
      </div>

      {/* =================================================
          CONTRIBUTION CALENDAR
          ================================================= */}

      <div
        className="github-scroll"
        role="region"
        aria-label="GitHub contribution calendar"
        tabIndex={0}
      >
        <div className="github-calendar">

          {/* Month labels */}

          <div
            className="github-months"
            style={{
              gridTemplateColumns: calendarColumns,
            }}
            aria-hidden="true"
          >
            {monthLabels.map(({ month, column }) => (
              <span
                key={`${month}-${column}`}
                style={{
                  gridColumn: column,
                }}
              >
                {month}
              </span>
            ))}
          </div>

          {/* Contribution heatmap */}

          <div
            className="github-grid"
            style={{
              gridTemplateColumns: calendarColumns,
            }}
            role="img"
            aria-label={`${contributions} contributions in the last 12 months`}
          >
            {weeks.map((week, weekIndex) =>
              week.contributionDays.map((day) => {
                const count = day.contributionCount;

                const tooltip = `${count} ${
                  count === 1
                    ? "contribution"
                    : "contributions"
                } on ${formatDate(day.date)}`;

                return (
                  <span
                    key={day.date}
                    className="github-cell"
                    data-level={
                      contributionLevels[
                        day.contributionLevel
                      ]
                    }
                    title={tooltip}
                    style={{
                      gridColumn: weekIndex + 1,
                      gridRow: day.weekday + 1,
                    }}
                  />
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* =================================================
          CONTRIBUTION CAPTION AND LEGEND
          ================================================= */}

      <div className="github-footer">
        <div className="github-caption">
          <strong>
            {contributions.toLocaleString("en-US")}
          </strong>{" "}
          contributions

          {firstDate && lastDate && (
            <>
              {" · "}
              {formatDate(firstDate)}
              {" – "}
              {formatDate(lastDate)}
            </>
          )}

          {" · "}

          <a
            href={activity.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
        </div>

        {/* Contribution intensity legend */}

        <div
          className="github-legend"
          aria-label="Contribution intensity from less to more"
        >
          <span>Less</span>

          {[0, 1, 2, 3, 4].map((level) => (
            <span
              key={level}
              className="github-cell"
              data-level={level}
              aria-hidden="true"
            />
          ))}

          <span>More</span>
        </div>
      </div>

      {/* =================================================
          CENTRE-ALIGNED GITHUB STATISTICS
          ================================================= */}

      <div className="github-stats">
        {statistics.map((stat) => (
          <a
            key={stat.title}
            className="github-stat"
            href={stat.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${stat.value} ${stat.title}. Open on GitHub`}
          >
            <strong>
              {stat.value.toLocaleString("en-US")}
            </strong>

            <span>{stat.title}</span>

            <small>{stat.subtitle}</small>
          </a>
        ))}
      </div>
    </div>
  );
}