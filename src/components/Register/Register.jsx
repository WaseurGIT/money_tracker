import { useState } from "react";
import { IoWalletOutline } from "react-icons/io5";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { loginUser, registerUser } from "../../authService";
import { useAuth } from "../../useAuth";

const Register = () => {
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    const newUser = {
      username: form.name.value,
      email,
      password,
    };

    setError("");
    setIsSubmitting(true);

    try {
      await registerUser(newUser);

      let loginResult;
      try {
        loginResult = await loginUser({ email, password });
      } catch (loginError) {
        await Swal.fire({
          title: "Account created",
          text: `Automatic sign-in failed: ${loginError.message}. Please sign in.`,
          icon: "warning",
          confirmButtonColor: "#287446",
          confirmButtonText: "Go to login",
        });
        navigate("/login");
        return;
      }

      setUser(loginResult.user);
      await Swal.fire({
        title: "Registration successful!",
        text: "Your account has been created and you are signed in.",
        icon: "success",
        confirmButtonColor: "#287446",
        confirmButtonText: "Continue",
      });
      navigate("/");
    } catch (registrationError) {
      setError(registrationError.message || "Registration failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="grid min-h-screen place-items-center bg-[#f5f7f5] p-3 text-[#17241d] sm:p-5">
      <div className="grid w-full max-w-[1120px] overflow-hidden rounded-[22px] border border-[#e8ede9] bg-white shadow-[0_28px_80px_rgba(28,50,37,0.1)] md:grid-cols-[1fr_0.92fr] md:rounded-[28px]">
        <aside className="relative isolate flex flex-col overflow-hidden bg-[#14251d] px-6 py-6 text-[#f4f8f5] sm:px-9 sm:py-8 lg:px-11 lg:py-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-[24%] -z-10 h-[310px] w-[310px] rounded-full border border-white/[0.08] shadow-[0_0_0_50px_rgba(255,255,255,0.02)]"
          />
          <Link
            className="relative z-10 inline-flex w-fit items-center gap-3 text-[15px] font-bold tracking-tight text-[#f7fbf8] no-underline sm:text-[17px]"
            to="/"
          >
            <span className="grid h-[38px] w-[38px] place-items-center rounded-xl border border-white/20 bg-white/10 text-[21px] text-[#a7e4b7]">
              <IoWalletOutline aria-hidden="true" />
            </span>
            MoneyTracker
          </Link>

          <div className="relative z-10 mt-9 max-w-[390px] sm:mt-12 lg:mt-14">
            
            <h1 className="mb-2 mt-3 max-w-[360px] text-[30px] font-semibold leading-[1.08] tracking-[-0.055em] text-[#f7fbf8] sm:mb-3 sm:mt-[18px] sm:text-[40px] lg:text-[48px]">
              Make every taka count.
            </h1>
            <p className="max-w-[350px] text-[13px] leading-7 text-[#b6c8bc] sm:text-[15px]">
              Keep your income, spending, and savings together in one calm,
              simple space.
            </p>
          </div>
        </aside>

        <section className="grid min-w-0 place-items-center px-6 py-7 sm:px-9 sm:py-8 lg:px-10 lg:py-10">
          <form onSubmit={handleRegisterSubmit} className="w-full max-w-[390px]">
            <header className="mb-5 sm:mb-6">
              <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#378552]">
                START HERE
              </p>
              <h2 className="text-[27px] font-semibold leading-tight tracking-[-0.045em] text-[#1b2b21] sm:text-[31px]">
                Create your account
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#758078]">
                A simpler way to see where your money goes.
              </p>
            </header>

            {error && (
              <p className="mb-4 text-sm text-red-700" role="alert">
                {error}
              </p>
            )}
            <div className="grid gap-3.5 sm:gap-4">
              <label className="grid gap-2 text-xs font-semibold text-[#35433a]">
                Your name
                <input
                  autoComplete="name"
                  className="h-11 w-full rounded-[10px] border border-[#dfe6e0] bg-white px-3.5 text-[13px] font-normal text-[#1b2b21] outline-none transition placeholder:text-[#a2ada5] hover:border-[#bdcbbf] focus:border-[#4a9a64] focus:ring-4 focus:ring-green-700/10 sm:h-[46px]"
                  name="name"
                  placeholder="e.g. Jennifer Lawrence"
                  type="text"
                />
              </label>

              <label className="grid gap-2 text-xs font-semibold text-[#35433a]">
                Email address
                <input
                  autoComplete="email"
                  className="h-11 w-full rounded-[10px] border border-[#dfe6e0] bg-white px-3.5 text-[13px] font-normal text-[#1b2b21] outline-none transition placeholder:text-[#a2ada5] hover:border-[#bdcbbf] focus:border-[#4a9a64] focus:ring-4 focus:ring-green-700/10 sm:h-[46px]"
                  name="email"
                  placeholder="you@example.com"
                  type="email"
                />
              </label>

              <label className="grid gap-2 text-xs font-semibold text-[#35433a]">
                Password
                <input
                  autoComplete="new-password"
                  className="h-11 w-full rounded-[10px] border border-[#dfe6e0] bg-white px-3.5 text-[13px] font-normal text-[#1b2b21] outline-none transition placeholder:text-[#a2ada5] hover:border-[#bdcbbf] focus:border-[#4a9a64] focus:ring-4 focus:ring-green-700/10 sm:h-[46px]"
                  name="password"
                  placeholder="Create a password"
                  type="password"
                />
              </label>

              <button
                className="mt-1 flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] border-0 bg-[#287446] px-4 text-[13px] font-semibold text-white shadow-[0_6px_14px_rgba(40,116,70,0.17)] transition hover:-translate-y-px hover:bg-[#20643b] hover:shadow-[0_9px_18px_rgba(40,116,70,0.22)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a9a64]"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Creating account..." : "Create account"}{" "}
                {!isSubmitting && <span aria-hidden="true">→</span>}
              </button>
            </div>

            <p className="mt-5 text-center text-xs text-[#758078]">
              Already have an account?{" "}
              <Link
                className="ml-0.5 font-semibold text-[#287446] no-underline hover:underline"
                to="/login"
              >
                Sign in
              </Link>
            </p>
          </form>
        </section>
      </div>
    </main>
  );
};

export default Register;
