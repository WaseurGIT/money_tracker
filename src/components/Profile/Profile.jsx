import { FiEdit2, FiMail, FiUser } from "react-icons/fi";
import { IoWalletOutline } from "react-icons/io5";
import LeftSideBar from "../LeftSideBar/LeftSideBar";
import Navbar from "../Navbar/Navbar";
import { useAuth } from "../../useAuth";

const Profile = () => {
  const { user } = useAuth();
  return (
    <div className="flex min-h-screen w-full bg-slate-50">
      <LeftSideBar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar />

        <main className="w-full flex-1 px-5 py-7 sm:px-8 sm:py-9">
          <div className="mx-auto w-full max-w-5xl">
            <header className="mb-6">
              <p className="text-sm font-medium text-indigo-600">Account</p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
                My Profile
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                View your personal information and account preferences.
              </p>
            </header>

            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex flex-col gap-5 border-b border-slate-100 p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                <div className="flex items-center gap-4">
                  <div
                    aria-hidden="true"
                    className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-indigo-50 text-3xl text-indigo-600"
                  >
                    <FiUser />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900">
                      {user.name || user.username || user.email || "Account"}
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Personal account
                    </p>
                  </div>
                </div>

                <button
                  className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:self-auto"
                  type="button"
                >
                  <FiEdit2 aria-hidden="true" />
                  Edit profile
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="text-sm font-semibold text-slate-900">
                  Account details
                </h3>
                <dl className="mt-4 grid gap-5 sm:grid-cols-2 sm:gap-x-8">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 text-slate-400" aria-hidden="true">
                      <FiUser />
                    </span>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">
                        Full name
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-slate-800">
                        {user.name || user.username || user.email || "Account"}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 text-slate-400" aria-hidden="true">
                      <FiMail />
                    </span>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">
                        Email address
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-slate-800">
                        {user.email || "Account"}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 text-slate-400" aria-hidden="true">
                      <IoWalletOutline />
                    </span>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">
                        Preferred currency
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-slate-800">
                        BDT (৳)
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Profile;
