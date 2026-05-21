import { FiMapPin, FiUsers, FiBook } from "react-icons/fi";

function ProfileCard({ user }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border">
      <div className="flex flex-col items-center text-center">
        <img
          src={user.avatar_url}
          alt={user.login}
          className="w-28 h-28 rounded-full mb-4"
        />

        <h2 className="text-2xl font-bold">
          {user.name || user.login}
        </h2>

        <p className="text-gray-500 mb-3">
          @{user.login}
        </p>

        {user.bio && (
          <p className="text-sm text-gray-600 mb-4">
            {user.bio}
          </p>
        )}

        {user.location && (
          <div className="flex items-center gap-2 text-gray-500 mb-4">
            <FiMapPin />
            <span>{user.location}</span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 w-full mt-4">
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center justify-center gap-2 mb-1">
              <FiUsers />
              <span className="font-semibold">
                {user.followers}
              </span>
            </div>

            <p className="text-sm text-gray-500">
              Followers
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center justify-center gap-2 mb-1">
              <FiBook />
              <span className="font-semibold">
                {user.public_repos}
              </span>
            </div>

            <p className="text-sm text-gray-500">
              Repositories
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;