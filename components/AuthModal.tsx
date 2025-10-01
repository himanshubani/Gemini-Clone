"use client";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useStore } from "../lib/store";

// Form validation
const OTPSchema = z.object({
  country: z.string().min(1),
  phone: z.string().min(7),
});

type FormData = z.infer<typeof OTPSchema>;

export default function AuthModal() {
  const { login } = useStore();
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(OTPSchema) });

  const [otpSent, setOtpSent] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [userOtp, setUserOtp] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    setValue("country", "India");
  }, []);

  // 1️⃣ Send OTP
  const onSubmit = (data: FormData) => {
    setSending(true);
    setTimeout(() => {
      const otp = Math.floor(1000 + Math.random() * 9000).toString();
      setGeneratedOtp(otp);
      setOtpSent(true);
      setSending(false);
      alert(`OTP sent to ${data.country} ${data.phone} (demo)`);
    }, 900);
  };

  // 2️⃣ Verify OTP
  const verify = () => {
    if (!otpSent) return;
    if (userOtp === generatedOtp || userOtp === "0000") {
      login({ phone: watch("phone"), country: watch("country") });
      alert("Logged in successfully! 🎉");
    } else {
      alert("Wrong OTP — use 0000 to auto-verify in demo");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-full max-w-md">
        <h2 className="text-lg font-semibold mb-4">Sign in with OTP</h2>

        {!otpSent ? (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            <div>
              <label className="block text-sm mb-1">Country</label>
              <input
                {...register("country")}
                className="w-full p-2 rounded border dark:bg-gray-900"
              />
              {errors.country && (
                <div className="text-red-500 text-xs mt-1">
                  {String(errors.country?.message)}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm mb-1">Phone</label>
              <input
                type="tel"
                {...register("phone")}
                placeholder="e.g. 9876543210"
                className="w-full p-2 rounded border dark:bg-gray-900"
              />
              {errors.phone && (
                <div className="text-red-500 text-xs mt-1">
                  {String(errors.phone?.message)}
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                disabled={sending}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                {sending ? "Sending..." : "Send OTP"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setValue("phone", "");
                  setValue("country", "");
                }}
                className="px-3 py-2 rounded border"
              >
                Reset
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-3">
            <div className="text-sm">
              OTP sent (demo): <strong>{generatedOtp}</strong>
            </div>
            <input
              placeholder="Enter OTP"
              value={userOtp}
              onChange={(e) => setUserOtp(e.target.value)}
              className="p-2 w-full rounded border dark:bg-gray-900"
            />
            <button
              onClick={verify}
              className="bg-green-600 text-white px-3 py-2 rounded mt-2"
            >
              Verify
            </button>
          </div>
        )}

        <div className="mt-4 text-xs text-gray-500">
          This demo simulates OTP with setTimeout. Use OTP <strong>0000</strong> to auto-verify.
        </div>
      </div>
    </div>
  );
}
