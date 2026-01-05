import { useCallback } from "react";
import { useUserInfo } from "../hooks";
import { clearAuth, getUserData } from "../utils/auth";
import Layout from "../components/Layout";

interface DashboardProps {
  onLogout: () => void;
}

function Dashboard({ onLogout }: DashboardProps) {
  const { data, isLoading, error: queryError } = useUserInfo();
  const error = queryError
    ? (queryError as any).message || "Failed to load user data"
    : "";

  const handleLogout = useCallback(() => {
    clearAuth();
    onLogout();
  }, [onLogout]);

  // If unauthorized, clear auth and logout
  if (queryError && (queryError as any).status === 401) {
    handleLogout();
  }

  // Try to get cached user data
  const cachedData = getUserData();

  // Mock data for dashboard stats
  const stats = [
    {
      title: "Users",
      value: "430",
      change: "+32.54%",
      changeType: "positive",
      period: "Last 30 days",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
          />
        </svg>
      ),
    },
    {
      title: "Subscriptions",
      value: "360",
      change: "-32.54%",
      changeType: "negative",
      period: "Last 30 days",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
          />
        </svg>
      ),
    },
    {
      title: "Generated Images",
      value: "43,583",
      change: "+32.54%",
      changeType: "positive",
      period: "Last 30 days",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      title: "Generated Codes",
      value: "34,385",
      change: "+32.54%",
      changeType: "positive",
      period: "Last 30 days",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
          />
        </svg>
      ),
    },
  ];

  const recentActivity = [
    {
      name: "Stella Powell",
      status: "Active",
      date: "03/27/2026",
      action: "View",
    },
    {
      name: "Aaron Dunn",
      status: "Pending",
      date: "08/14/2026",
      action: "View",
    },
    {
      name: "Eleanor Kim",
      status: "Active",
      date: "11/17/2026",
      action: "View",
    },
    {
      name: "Joshua Cook",
      status: "Active",
      date: "08/09/2026",
      action: "View",
    },
    {
      name: "Anna Russell",
      status: "Pending",
      date: "08/09/2026",
      action: "View",
    },
  ];

  return (
    <Layout onLogout={onLogout}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-base-content">Overview</h1>
            <p className="text-base-content/70 mt-1">
              Welcome back! Here's what's happening.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn btn-outline btn-sm" title="Search dashboard">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
            <button
              className="btn btn-outline btn-sm"
              title="Dashboard settings"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="card bg-base-100 shadow-sm border border-base-200"
            >
              <div className="card-body p-6">
                <div className="flex items-center justify-between">
                  <div className="text-base-content/60">{stat.icon}</div>
                  <div
                    className={`badge badge-sm ${
                      stat.changeType === "positive"
                        ? "badge-success"
                        : "badge-error"
                    }`}
                  >
                    {stat.change}
                  </div>
                </div>
                <div className="mt-4">
                  <div className="text-sm text-base-content/70">
                    {stat.title}
                  </div>
                  <div className="text-3xl font-bold text-base-content mt-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-base-content/50 mt-1">
                    {stat.period}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Chart 1 */}
          <div className="card bg-base-100 shadow-sm border border-base-200">
            <div className="card-body p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold">Total New Users</h3>
                <select
                  className="select select-sm select-bordered"
                  aria-label="Select time period"
                >
                  <option>6 months</option>
                  <option>12 months</option>
                </select>
              </div>
              <div className="h-64 bg-base-200 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">📊</div>
                  <p className="text-base-content/60">
                    Chart visualization would go here
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Chart 2 */}
          <div className="card bg-base-100 shadow-sm border border-base-200">
            <div className="card-body p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold">Total New Users</h3>
                <select
                  className="select select-sm select-bordered"
                  aria-label="Select time period"
                >
                  <option>15 days</option>
                  <option>30 days</option>
                </select>
              </div>
              <div className="h-64 bg-base-200 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">📈</div>
                  <p className="text-base-content/60">
                    Line chart visualization would go here
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tables Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Latest Registrations */}
          <div className="card bg-base-100 shadow-sm border border-base-200">
            <div className="card-body p-6">
              <h3 className="text-lg font-semibold mb-4">
                Latest Registrations
              </h3>
              <div className="overflow-x-auto">
                <table className="table table-sm">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentActivity.map((item, index) => (
                      <tr key={index}>
                        <td className="font-medium">{item.name}</td>
                        <td>
                          <span
                            className={`badge badge-sm ${
                              item.status === "Active"
                                ? "badge-success"
                                : "badge-warning"
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td className="text-sm text-base-content/70">
                          {item.date}
                        </td>
                        <td>
                          <button className="btn btn-ghost btn-xs">View</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Latest Transactions */}
          <div className="card bg-base-100 shadow-sm border border-base-200">
            <div className="card-body p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Latest Transactions</h3>
                <select
                  className="select select-sm select-bordered"
                  aria-label="Select time period"
                >
                  <option>Last Month</option>
                  <option>Last Week</option>
                </select>
              </div>
              <div className="overflow-x-auto">
                <table className="table table-sm">
                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Package</th>
                      <th>Price</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentActivity.map((item, index) => (
                      <tr key={index}>
                        <td className="font-medium">{item.name}</td>
                        <td className="text-sm">Starter</td>
                        <td className="font-medium">$11.99</td>
                        <td>
                          <span
                            className={`badge badge-sm ${
                              index % 2 === 0 ? "badge-success" : "badge-error"
                            }`}
                          >
                            {index % 2 === 0 ? "Active" : "Expired"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Error/Loading States */}
        {isLoading && (
          <div className="card bg-base-100 shadow-sm border border-base-200">
            <div className="card-body p-6">
              <div className="flex items-center justify-center py-12">
                <span className="loading loading-spinner loading-lg text-primary"></span>
                <span className="ml-4 text-base-content/70">
                  Loading dashboard data...
                </span>
              </div>
            </div>
          </div>
        )}

        {error && !isLoading && (
          <div className="alert alert-error">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="stroke-current shrink-0 h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{error}</span>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Dashboard;
