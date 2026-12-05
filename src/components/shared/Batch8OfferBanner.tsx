import { Gift } from "lucide-react";


const Batch8OfferBanner = () => {
    return (
         <div className="relative mx-auto mb-12 w-fit max-w-full">
                        {/* Outer glow */}
                        <div className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-r from-[#ffd60a]/30 via-emerald-400/25 to-[#ffd60a]/30 blur-2xl motion-safe:animate-pulse" />

                        {/* "Limited offer" tag */}
                        <span className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-red-500 to-orange-500 px-4 py-1 font-bangla text-xs font-extrabold uppercase tracking-wide text-white shadow-[0_4px_14px_rgba(239,68,68,0.45)] sm:text-sm">
                            🔥 লিমিটেড অফার
                        </span>

                        <div className="relative rounded-3xl bg-gradient-to-r from-[#ffd60a] via-emerald-400 to-[#ffd60a] p-[2px] shadow-[0_0_50px_rgba(255,214,10,0.35)]">
                            <div className="flex flex-col items-center gap-4 rounded-[calc(1.5rem-2px)] bg-[#111115] px-5 pb-6 pt-8 sm:flex-row sm:gap-5 sm:px-8 sm:py-7 sm:text-left">
                                <span className="relative flex h-14 w-14 shrink-0 items-center justify-center sm:h-16 sm:w-16">
                                    <span className="absolute inset-0 rounded-full bg-[#ffd60a]/50 motion-safe:animate-ping" />
                                    <span className="relative flex h-full w-full items-center justify-center rounded-full bg-[#ffd60a] text-black shadow-[0_0_25px_rgba(255,214,10,0.6)]">
                                        <Gift className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" />
                                    </span>
                                </span>
                                <p className="font-bangla text-xl font-bold leading-snug text-white sm:text-2xl lg:text-3xl">
                                    ব্যাচ ৮ এ জয়েন করলে{' '}
                                    <span className="whitespace-nowrap font-extrabold text-[#ffd60a] [text-shadow:0_0_18px_rgba(255,214,10,0.55)]">
                                        <span className="mx-1 inline-block align-[-0.12em] text-[2.2em] leading-none tracking-tight [text-shadow:0_0_28px_rgba(255,214,10,0.7)]">
                                            ১৯০০+
                                        </span>
                                        টাকার
                                    </span>{' '}
                                    প্রোডাক্ট পাচ্ছেন{' '}
                                    <span className="mt-1 inline-block whitespace-nowrap rounded-lg bg-emerald-500 px-3 py-0.5 font-extrabold text-white shadow-[0_0_20px_rgba(16,185,129,0.55)] sm:mt-0">
                                        সম্পূর্ণ ফ্রিতে!
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>
    );
};

export default Batch8OfferBanner;