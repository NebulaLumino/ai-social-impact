"use client";

import { useState } from "react";
import { generateText } from "ai";
import { createDeepSeek } from "@ai-sdk/deepseek";

function getDeepSeekClient() {
  return createDeepSeek({
    apiKey: "sk-48987c1a1dc246ecb1b52a01647e8b16",
  });
}

export default function SocialImpactPage() {
  const [form, setForm] = useState({
    socialIssue: "",
    skillsExperience: "",
    timeAvailable: "",
    budget: "",
    impactModality: "",
    careerOrVolunteer: "",
    location: "",
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");

    try {
      const { text } = await generateText({
        model: getDeepSeekClient()("deepseek-chat"),
        system: `You are a social entrepreneurship advisor and impact strategy consultant. You help people who want to make a meaningful difference in the world — whether through formal volunteering, starting a nonprofit, or embedding social purpose into a for-profit venture. You draw from social enterprise models, logic model frameworks, theory of change methodology, and community organizing best practices. Be mission-driven, strategic, and practical. Format output with clear markdown headers and structured sections.`,
        prompt: `Generate a comprehensive volunteer and social impact project plan based on the following information:

**Social Issue You Care About Most:** ${form.socialIssue || "Not specified"}
**Skills and Experience You Can Offer:** ${form.skillsExperience || "Not specified"}
**Time Available:** ${form.timeAvailable || "Not specified"}
**Budget:** ${form.budget || "Not specified"}
**Preferred Impact Modality:** ${form.impactModality || "Not specified"}
**Volunteering vs. Career:** ${form.careerOrVolunteer || "Not specified"}
**Location Scope:** ${form.location || "Not specified"}

Please generate a complete social impact plan including:

# Volunteer & Social Impact Project Planner

## 1. Issue Analysis
Deep dive into the root causes of the identified social issue, the key stakeholders, and the landscape of existing solutions.

## 2. Impact Type Recommendation
Which type of social impact is the best fit for this person and issue — direct service, advocacy, capacity building, research, or building/organizing — with rationale.

## 3. Volunteer Opportunity Recommendations
3 specific volunteer opportunities matched to the person's skills, passion, time availability, and location scope.

## 4. Skill-Based Volunteering Strategy
How to leverage professional skills (project management, marketing, finance, tech, etc.) for maximum social impact.

## 5. Social Enterprise Model Options
If applicable, options for structuring the social impact work: nonprofit, B-Corp, for-profit with cause, social business, etc.

## 6. Logic Model (Activities → Outputs → Outcomes)
A logic model showing the specific activities, expected outputs, and measurable outcomes for this impact plan.

## 7. Theory of Change Narrative
A narrative explaining HOW the planned activities will lead to the desired social change — the causal chain.

## 8. Impact Measurement Framework
Key metrics and indicators to track whether the impact work is actually making a difference.

## 9. 6-Month Social Impact Roadmap
Month-by-month milestones from starting out to having measurable early impact.

## 10. Partnership & Networking Targets
Key organizations, networks, or individuals to connect with to amplify impact.
`,
      });
      setOutput(text);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen text-white"
      style={{ background: "linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 100%)" }}
    >
      <header className="border-b border-purple-500/20 px-6 py-5">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold text-purple-300">
            🌏 Volunteer & Social Impact Project Planner Generator
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Design a meaningful social impact strategy aligned with your skills and passion
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <form onSubmit={handleSubmit} className="space-y-6 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Social Issue You Care About Most *
              </label>
              <textarea
                name="socialIssue"
                value={form.socialIssue}
                onChange={handleChange}
                required
                rows={3}
                placeholder="e.g., Climate change, youth education, food insecurity, mental health, racial equity, housing..."
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Skills and Experience You Can Offer *
              </label>
              <textarea
                name="skillsExperience"
                value={form.skillsExperience}
                onChange={handleChange}
                required
                rows={2}
                placeholder="e.g., Marketing, teaching, software development, fundraising, healthcare background..."
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Time Available *
              </label>
              <select
                name="timeAvailable"
                value={form.timeAvailable}
                onChange={handleChange}
                required
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              >
                <option value="">Select time commitment</option>
                <option value="1-3 hrs/month">1-3 hours/month</option>
                <option value="3-5 hrs/month">3-5 hours/month</option>
                <option value="5-10 hrs/month">5-10 hours/month</option>
                <option value="10+ hrs/month">10+ hours/month</option>
                <option value="part-time">Part-time (20+ hrs/week)</option>
                <option value="full-time">Full-time</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Budget
              </label>
              <select
                name="budget"
                value={form.budget}
                onChange={handleChange}
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              >
                <option value="">Select budget</option>
                <option value="0">$0 (pure volunteering)</option>
                <option value="small 100-1000">$100 - $1,000/year</option>
                <option value="medium 1000-10000">$1,000 - $10,000/year</option>
                <option value="large 10000+">$10,000+ / investing in a venture</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Preferred Impact Modality *
              </label>
              <select
                name="impactModality"
                value={form.impactModality}
                onChange={handleChange}
                required
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              >
                <option value="">Select modality</option>
                <option value="direct service">Direct service (working with people affected)</option>
                <option value="advocacy">Advocacy (policy change, awareness)</option>
                <option value="capacity building">Capacity building (helping orgs run better)</option>
                <option value="research">Research (documenting, studying issues)</option>
                <option value="building organizations">Building new organizations or programs</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Volunteering vs. Career *
              </label>
              <select
                name="careerOrVolunteer"
                value={form.careerOrVolunteer}
                onChange={handleChange}
                required
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              >
                <option value="">Select approach</option>
                <option value="volunteer">Volunteering (unpaid, side commitment)</option>
                <option value="career">Career (want to work in social impact sector)</option>
                <option value="both">Both (volunteering now, career pivot later)</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Location Scope *
              </label>
              <select
                name="location"
                value={form.location}
                onChange={handleChange}
                required
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              >
                <option value="">Select scope</option>
                <option value="local">Local / Community (my city or region)</option>
                <option value="national">National (within my country)</option>
                <option value="global">Global / Remote (anywhere in the world)</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors text-sm"
          >
            {loading ? "Designing Your Social Impact Plan..." : "Generate Social Impact Plan"}
          </button>
        </form>

        {error && (
          <div className="mb-6 p-4 bg-red-900/30 border border-red-500/50 rounded-lg text-red-300 text-sm">
            {error}
          </div>
        )}

        {output && (
          <div className="bg-gray-900/50 border border-purple-500/30 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-purple-300 mb-4">Your Social Impact Plan</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap">
              {output}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
