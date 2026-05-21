import {
  FiGitCommit,
  FiStar,
  FiGitPullRequest,
} from "react-icons/fi";

function RecentActivity({ activity }) {
  const getIcon = (type) => {
    if (type === "PushEvent") {
      return <FiGitCommit />;
    }

    if (type === "PullRequestEvent") {
      return <FiGitPullRequest />;
    }

    return <FiStar />;
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border">
      <h2 className="text-xl font-bold mb-6">
        Recent Activity
      </h2>

      <div className="space-y-5">
        {activity.slice(0, 6).map((event, index) => (
          <div
            key={index}
            className="flex gap-4 border-b pb-4"
          >
            <div className="text-xl mt-1">
              {getIcon(event.type)}
            </div>

            <div>
              <p className="font-medium">
                {event.type.replace("Event", "")}
              </p>

              <p className="text-sm text-gray-500">
                {event.repo.name}
              </p>

              <p className="text-xs text-gray-400 mt-1">
                {new Date(
                  event.created_at
                ).toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentActivity;