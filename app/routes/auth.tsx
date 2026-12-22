import { useEffect } from "react";
import {
  useLocation,
  useNavigate,
  useParams,
  type MetaArgs,
} from "react-router";
import { usePuterStore } from "~/lib/putter";

export const meta = ({}: MetaArgs) => {
  return [
    { title: "Resumid | Auth" },
    { name: "description", content: "Log in to your resumid account" },
  ];
};

const auth = () => {
  const { isLoading, auth } = usePuterStore();
  const navigate = useNavigate();
  const location = useLocation();
  const next = location.search.split("next=")[1];

  useEffect(() => {
    if (auth.isAuthenticated) navigate(next);
  }, [auth.isAuthenticated, next]);

  return (
    <main className="bg-[url('/images/bg-auth.svg')]  bg-cover flex items-center justify-center">
      <div className="gradient-border shadow-lg">
        <section className="flex flex-col gap-8 bg-white p-10 rounded-2xl">
          <div className="flex flex-col items-center text-center gap-2">
            <h1>Log in </h1>
            <h2>Login to your resumid account to continue</h2>
          </div>
          {isLoading ? (
            <div>
              <button className="auth-button animate-pulse">
                Signing in...
              </button>
            </div>
          ) : (
            <>
              {auth.isAuthenticated ? (
                <div>
                  <button className="auth-button " onClick={auth.signOut}>
                    Sign Out
                  </button>
                </div>
              ) : (
                <div>
                  <button className="auth-button " onClick={auth.signIn}>
                    Login
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
};

export default auth;
