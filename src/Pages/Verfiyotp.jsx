import React, { useState } from "react";
import { REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp";
import { useDispatch } from "react-redux";
import { VerifyOtp } from "../Redux/Api/userApi";
import toast from "react-hot-toast";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

const Verfiyotp = () => {
  const dispatch = useDispatch();
  const [verifyotp, setverifyotp] = useState({ verifyCode: "" });

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (verifyotp.verifyCode.length < 4) {
      toast.error("Please enter the 4-digit verification code");
      return;
    }

    dispatch(VerifyOtp(verifyotp))
      .unwrap()
      .then((res) => {
        if (res?.success) {
          toast.success(res.message);
          localStorage.setItem("token", res?.data?.refreshToken);
          window.location.href = "/";
        } else {
          toast.error(res?.message || "Invalid verification code");
        }
      })
      .catch(() => {});
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-5 py-12">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-8 text-center">
        <h1 className="font-serif text-3xl font-medium tracking-tight text-foreground">
          Verify your email
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Enter the 4-digit code sent to your email address.
        </p>

        <form onSubmit={handleVerifyOtp} className="mt-7 space-y-6">
          <div className="flex justify-center">
            <InputOTP
              maxLength={4}
              value={verifyotp.verifyCode}
              pattern={REGEXP_ONLY_DIGITS_AND_CHARS}
              onChange={(val) => setverifyotp({ verifyCode: val })}
            >
              <InputOTPGroup className="flex gap-2.5">
                {[0, 1, 2, 3].map((idx) => (
                  <InputOTPSlot
                    key={idx}
                    index={idx}
                    className="h-12 w-12 rounded-lg border border-border bg-background text-lg font-medium"
                  />
                ))}
              </InputOTPGroup>
            </InputOTP>
          </div>

          <button type="submit" className="cmn-btn w-full">
            Verify Code
          </button>
        </form>
      </div>
    </div>
  );
};

export default Verfiyotp;
