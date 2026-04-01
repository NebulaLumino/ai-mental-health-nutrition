"use client";
import { useState } from "react";
import ReactMarkdown from "react-markdown";

const options_mentalGoal = (
    <>
      <option value="reduce anxiety">reduce anxiety</option>
              <option value="support depression">support depression</option>
              <option value="improve focus/cognition">improve focus/cognition</option>
              <option value="stable mood">stable mood</option>
              <option value="all of the above">all of the above</option>
    </>
  );
const options_dietaryPref = (
    <>
      <option value="omnivore">omnivore</option>
              <option value="vegetarian">vegetarian</option>
              <option value="vegan">vegan</option>
              <option value="pescatarian">pescatarian</option>
              <option value="other">other</option>
    </>
  );
const options_dietQuality = (
    <>
      <option value="poor (lots of processed food)">poor (lots of processed food)</option>
              <option value="fair">fair</option>
              <option value="good">good</option>
              <option value="excellent">excellent</option>
    </>
  );
const options_sleepQuality = (
    <>
      <option value="poor">poor</option>
              <option value="fair">fair</option>
              <option value="good">good</option>
              <option value="excellent">excellent</option>
    </>
  );
const options_budget = (
    <>
      <option value="tight budget">tight budget</option>
              <option value="moderate">moderate</option>
              <option value="flexible">flexible</option>
    </>
  );
export default function Page() {
  const [form, setForm] = useState({
          ["mentalGoal"]: "",
          ["dietaryPref"]: "",
          ["dietQuality"]: "",
          ["gutSymptoms"]: "",
          ["sleepQuality"]: "",
          ["budget"]: "",
          ["healthConditions"]: "",
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            "mentalGoal": form["mentalGoal"],
            "dietaryPref": form["dietaryPref"],
            "dietQuality": form["dietQuality"],
            "gutSymptoms": form["gutSymptoms"],
            "sleepQuality": form["sleepQuality"],
            "budget": form["budget"],
            "healthConditions": form["healthConditions"],
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
            style={{ backgroundColor: "hsl(var(--tw-pink-900))", border: "1px solid hsl(var(--tw-pink-500))" }}
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{ color: "hsl(var(--tw-pink-400))" }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold mb-2">
            <span className="text-pink-400">AI</span> Nutrition & Mental Health Advisor
          </h1>
          <p className="text-gray-400 text-base">Food-based mental health plans connecting nutrition to mood, anxiety, depression, and cognition.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 mb-8">
<div><label className="block text-sm font-medium text-gray-300 mb-2">Mental Health Goal</label><select value={form["mentalGoal"]} onChange={(e)=>setForm({...form,"mentalGoal":e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none">{options_mentalGoal}</select></div>
<div><label className="block text-sm font-medium text-gray-300 mb-2">Dietary Preference</label><select value={form["dietaryPref"]} onChange={(e)=>setForm({...form,"dietaryPref":e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none">{options_dietaryPref}</select></div>
<div><label className="block text-sm font-medium text-gray-300 mb-2">Current Diet Quality</label><select value={form["dietQuality"]} onChange={(e)=>setForm({...form,"dietQuality":e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none">{options_dietQuality}</select></div>
<div><label className="block text-sm font-medium text-gray-300 mb-2">Gut Health Symptoms</label><textarea value={form["gutSymptoms"]} onChange={(e)=>setForm({...form,"gutSymptoms":e.target.value})} placeholder="Enter gut health symptoms..." rows={3} className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none resize-none" /></div>
<div><label className="block text-sm font-medium text-gray-300 mb-2">Sleep Quality</label><select value={form["sleepQuality"]} onChange={(e)=>setForm({...form,"sleepQuality":e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none">{options_sleepQuality}</select></div>
<div><label className="block text-sm font-medium text-gray-300 mb-2">Budget Tier</label><select value={form["budget"]} onChange={(e)=>setForm({...form,"budget":e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none">{options_budget}</select></div>
<div><label className="block text-sm font-medium text-gray-300 mb-2">Physical Health Conditions</label><textarea value={form["healthConditions"]} onChange={(e)=>setForm({...form,"healthConditions":e.target.value})} placeholder="Enter physical health conditions..." rows={3} className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none resize-none" /></div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            style={{ backgroundColor: loading ? "hsl(0,0%,12%)" : "hsl(var(--tw-pink-500))" }}
          >
            {loading ? (
              <>
                <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Generating...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Generate My Plan
              </>
            )}
          </button>
        </form>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-900/30 border border-red-700 text-red-300 text-sm">
            {error}
          </div>
        )}

        {output && (
          <div className="rounded-xl border overflow-hidden" style={{ borderColor: "hsl(0,0%,15%)", backgroundColor: "rgba(20,20,20,0.5)" }}>
            <div className="px-5 py-3 border-b flex items-center gap-2" style={{ borderColor: "hsl(var(--tw-pink-500)/30)" }}>
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "hsl(var(--tw-pink-500))" }} />
              <span className="text-sm font-medium" style={{ color: "hsl(var(--tw-pink-400))" }}>
                Your Generated Plan
              </span>
            </div>
            <div className="p-6 prose prose-invert prose-sm max-w-none whitespace-pre-wrap text-gray-200">
              <ReactMarkdown>{output}</ReactMarkdown>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
