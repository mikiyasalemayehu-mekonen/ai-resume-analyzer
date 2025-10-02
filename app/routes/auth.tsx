import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { usePuterStore } from "~/lib/puter";

export const meta = () => [
  { title: "ResuAi|Auth" },
  { name: "description", content: "Log into Your account" },
];

function Auth() {
  const { isLoading, auth } = usePuterStore();
  const location = useLocation();
  const next = location.search.split("next=")[1] || "/"; // Fallback to root if no next
  const navigate = useNavigate();

  useEffect(() => {
    if (auth.isAuthenticated) navigate(next);
  }, [auth.isAuthenticated, next]);

  return (
    <main className="bg-[url('/images/bg-main.svg')] bg-cover min-h-screen flex items-center justify-center">
      <div className="gradient-hover shadow-lg mx-auto max-w-md">
        {" "}
        
        <section className="flex flex-col gap-8 bg-white rounded-2xl p-6 ">
          {" "}
         
          <div className="flex flex-col items-center gap-2 text-center">
            <h1 className="text-xl font-bold">Welcome</h1>{" "}
          
            <h2 className="text-[16px] ">
              Log In to Continue Your Job Journey
            </h2>{" "}
           
          </div>
          <div>
            {isLoading ? (
              <button className="auth-button animate-pulse w-full py-3 rounded-md bg-gray-300 text-gray-700 cursor-not-allowed">
                <p>Signing you in...</p>
              </button>
            ) : (
              <>
                {auth.isAuthenticated ? (
                  <button
                    className="auth-button w-full py-3 rounded-md bg-red-500 text-white hover:bg-red-600"
                    onClick={auth.signOut}
                  >
                    <p>Log Out</p>
                  </button>
                ) : (
                  <button
                    className="auth-button w-full py-3 rounded-md bg-blue-500 text-white hover:bg-blue-600"
                    onClick={auth.signIn}
                  >
                    <p>Log In</p>
                  </button>
                )}
              </>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

export default Auth;
