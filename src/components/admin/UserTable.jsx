import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { allUsersGet } from "../../actions/usersAction";

import {
  FiSearch,
  FiUsers,
  FiShield,
  FiShoppingBag,
  FiCreditCard,
  FiTrash2,
  FiUser,
} from "react-icons/fi";

export default function UsersTable() {
  const { loading, users, error } = useSelector(
    (state) => state.usersState
  );

  const dispatch = useDispatch();

  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(allUsersGet());
  }, [dispatch]);

  const filteredUsers = useMemo(() => {
    if (!users) return [];

    const searchValue = search.toLowerCase().trim();

    return users.filter((user) => {
      return (
        user.name?.toLowerCase().includes(searchValue) ||
        user.email?.toLowerCase().includes(searchValue)
      );
    });
  }, [users, search]);

  return (
    <div className="h-screen w-full overflow-hidden bg-gray-950 p-3 md:p-5 text-gray-100">
      <div className="mx-auto flex h-full max-w-7xl flex-col overflow-hidden">
        <div className="mb-5 flex shrink-0 flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Users Management
            </h1>
            <p className="mt-1 text-sm text-gray-400">
              Manage all registered users and their activities
            </p>
          </div>
          <div className="flex w-full items-center gap-4 rounded-2xl border border-gray-800 bg-gray-900 p-4 shadow-lg sm:w-fit sm:min-w-[190px]">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-800 text-cyan-400">
              <FiUsers size={21} />
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500">
                Total Users
              </p>
              <h2 className="mt-1 text-2xl font-bold text-white">
                {users?.length || 0}
              </h2>
            </div>
          </div>
        </div>

        {/* Search Section */}
        <div className="mb-5 flex shrink-0 flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Search Input */}
          <div className="relative w-full lg:max-w-md">
            <FiSearch
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-gray-700 bg-gray-900 py-3 pl-11 pr-4 text-sm text-gray-200 placeholder:text-gray-500 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/10"
            />
          </div>

          {/* Search Result */}
          <p className="text-sm text-gray-500">
            Showing{" "}
            <span className="font-semibold text-gray-300">
              {filteredUsers.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-gray-300">
              {users?.length || 0}
            </span>{" "}
            users
          </p>

        </div>

        {/* Error */}
        {error && (
          <div className="mb-4 shrink-0 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        {/* Table Container */}
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-gray-800 bg-gray-900 shadow-xl">

          {loading ? (

            <div className="flex flex-1 items-center justify-center">
              <div className="text-center">
                <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-gray-600 border-t-cyan-400" />
                <p className="mt-3 text-sm text-gray-500">
                  Loading users...
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Scrollable Table */}
              <div className="min-h-0 flex-1 overflow-auto custom-scrollbar">
                <table className="w-full min-w-[850px] border-collapse">
                  {/* Sticky Header */}
                  <thead className="sticky top-0 z-10 bg-gray-800">
                    <tr className="border-b border-gray-700">
                      <th className="whitespace-nowrap px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Avatar
                      </th>
                      <th className="whitespace-nowrap px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Name
                      </th>
                      <th className="whitespace-nowrap px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Email
                      </th>
                      <th className="whitespace-nowrap px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Role
                      </th>
                      <th className="whitespace-nowrap px-5 py-4 text-center text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Orders
                      </th>
                      <th className="whitespace-nowrap px-5 py-4 text-center text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Payments
                      </th>
                      <th className="whitespace-nowrap px-5 py-4 text-center text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Actions
                      </th>
                    </tr>
                  </thead>

                  {/* Table Body */}
                  <tbody>

                    {filteredUsers.length > 0 ? (

                      filteredUsers.map((user) => (

                        <tr
                          key={user._id || user.id}
                          className="border-b border-gray-800 transition hover:bg-gray-800/70"
                        >

                          {/* Avatar */}
                          <td className="px-5 py-4">

                            {user.avatar ? (

                              <img
                                src={user.avatar}
                                alt={user.name}
                                className="h-11 w-11 rounded-full object-cover ring-2 ring-gray-700"
                              />

                            ) : (

                              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-800 text-gray-400">
                                <FiUser size={20} />
                              </div>

                            )}

                          </td>

                          {/* Name */}
                          <td className="px-5 py-4">

                            <div>
                              <p className="text-sm font-semibold text-gray-200">
                                {user.name}
                              </p>

                              <p className="mt-0.5 text-xs text-gray-500">
                                Registered User
                              </p>
                            </div>

                          </td>

                          {/* Email */}
                          <td className="px-5 py-4">

                            <p className="text-sm text-gray-400">
                              {user.email}
                            </p>

                          </td>

                          {/* Role */}
                          <td className="px-5 py-4">

                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                                user.role?.toLowerCase() === "admin"
                                  ? "bg-red-500/10 text-red-400"
                                  : "bg-blue-500/10 text-blue-400"
                              }`}
                            >

                              {user.role?.toLowerCase() === "admin" ? (
                                <FiShield size={13} />
                              ) : (
                                <FiUsers size={13} />
                              )}

                              {user.role}

                            </span>

                          </td>

                          {/* Orders */}
                          <td className="px-5 py-4 text-center">

                            <div className="inline-flex items-center gap-2 text-sm text-gray-300">

                              <FiShoppingBag
                                size={15}
                                className="text-gray-500"
                              />

                              {user.orders?.length || 0}

                            </div>

                          </td>

                          {/* Payments */}
                          <td className="px-5 py-4 text-center">

                            <div className="inline-flex items-center gap-2 text-sm text-gray-300">

                              <FiCreditCard
                                size={15}
                                className="text-gray-500"
                              />

                              {user.payments?.length || 0}

                            </div>

                          </td>

                          {/* Actions */}
                          <td className="px-5 py-4 text-center">

                            <button
                              type="button"
                              className="inline-flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-400 transition hover:border-red-500/40 hover:bg-red-500/20 hover:text-red-300"
                            >

                              <FiTrash2 size={14} />

                              Delete

                            </button>

                          </td>

                        </tr>

                      ))

                    ) : (

                      <tr>

                        <td
                          colSpan="7"
                          className="px-5 py-16 text-center"
                        >

                          <div className="flex flex-col items-center justify-center">

                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-800 text-gray-500">
                              <FiUsers size={24} />
                            </div>

                            <h3 className="mt-4 text-sm font-semibold text-gray-300">
                              No users found
                            </h3>

                            <p className="mt-1 text-xs text-gray-500">
                              Try changing your search keyword.
                            </p>

                          </div>

                        </td>

                      </tr>

                    )}

                  </tbody>

                </table>

              </div>

              {/* Footer - Fixed */}
              <div className="flex shrink-0 flex-col gap-2 border-t border-gray-800 bg-gray-950/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

                <p className="text-xs text-gray-500">
                  Total registered users
                </p>

                <p className="text-sm font-semibold text-gray-300">
                  {filteredUsers.length} users
                </p>

              </div>

            </>

          )}

        </div>

      </div>

      {/* Custom Scrollbar */}
      <style>{`
        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #0891b2 #111827;
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: #111827;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #0891b2;
          border-radius: 10px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #06b6d4;
        }
      `}</style>

    </div>
  );
}
