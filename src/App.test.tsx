import { afterEach, describe, it, expect, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { App } from "./App";
import {
  certifications,
  education,
  experience,
  profile,
  projects,
  skills,
} from "./data/portfolio";

describe("Portfolio Passport Application", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders closed passport cover initially and opens into identity & capabilities spread", () => {
    vi.useFakeTimers();
    render(<App />);
    expect(screen.getByText(/Advaya Verma,/i)).toBeInTheDocument();

    const openBtn = screen.getByRole("button", {
      name: /Open Advaya Verma Portfolio Passport/i,
    });
    act(() => {
      fireEvent.click(openBtn);
      vi.advanceTimersByTime(500);
    });

    expect(screen.getByText("ADVAYA VERMA PASSPORT")).toBeInTheDocument();
    expect(screen.getByText(profile.name)).toBeInTheDocument();

    for (const category of Object.keys(skills)) {
      expect(screen.getByText(category)).toBeInTheDocument();
    }
  });

  it("opens full skill details and full bio modal from identity spread", () => {
    render(<App />);
    const tabs = screen.getAllByRole("tab");
    fireEvent.click(tabs[1]!);

    fireEvent.click(screen.getByText("Data Engineering"));
    for (const item of skills["Data Engineering"]) {
      expect(screen.getByText(item)).toBeInTheDocument();
    }

    fireEvent.click(screen.getByRole("button", { name: /Close detail dialog/i }));
    fireEvent.click(screen.getByRole("button", { name: /Read bio/i }));
    expect(screen.getByText(profile.summary)).toBeInTheDocument();
  });

  it("displays flagship archway and opens full project case study modal", () => {
    render(<App />);
    const tabs = screen.getAllByRole("tab");
    fireEvent.click(tabs[2]!);

    const flagship = screen.getByRole("button", {
      name: new RegExp(
        projects[0]!.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        "i"
      ),
    });
    fireEvent.click(flagship);

    expect(screen.getByText(projects[0]!.description)).toBeInTheDocument();
    for (const highlight of projects[0]!.highlights) {
      expect(screen.getByText(highlight)).toBeInTheDocument();
    }
  });

  it("renders stamp spreads, track record spread, and MRZ summary spread", () => {
    render(<App />);
    const tabs = screen.getAllByRole("tab");

    // Stamps Spread III (projects[8] + 3 certifications)
    fireEvent.click(tabs[5]!);
    expect(
      screen.getByText(/OCI 2025 Certified Generative AI Professional/i)
    ).toBeInTheDocument();

    // Track Record spread (experience + education)
    fireEvent.click(tabs[6]!);
    expect(screen.getByText(experience[0]!.role)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Coursework \(10\)/i }));
    for (const course of education[0]!.coursework) {
      expect(screen.getByText(course)).toBeInTheDocument();
    }
    fireEvent.click(screen.getByRole("button", { name: /Close detail dialog/i }));

    // Summary spread with MRZ footer
    fireEvent.click(tabs[7]!);
    expect(screen.getByText(/12 \/ 12 STAMPS COLLECTED/i)).toBeInTheDocument();
  });

  it("renders all 9 projects, 3 certifications, experience, education, and resume in Full Archive view", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /All sections/i }));

    for (const project of projects) {
      expect(screen.getByText(project.title)).toBeInTheDocument();
    }
    for (const cert of certifications) {
      expect(screen.getByText(cert.title)).toBeInTheDocument();
    }
    for (const exp of experience) {
      expect(screen.getByText(exp.role)).toBeInTheDocument();
    }
    for (const edu of education) {
      expect(screen.getAllByText(edu.institution).length).toBeGreaterThan(0);
    }

    const resumeLink = screen.getByRole("link", { name: /Resume PDF/i });
    expect(resumeLink).toHaveAttribute("href", profile.resumeFile);
  });

  it("renders dark astrolabe contact outro with exact profile links", () => {
    render(<App />);
    const tabs = screen.getAllByRole("tab");
    fireEvent.click(tabs[tabs.length - 1]!);

    expect(screen.getByText(profile.email)).toBeInTheDocument();
    expect(screen.getByText(profile.phone)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Download Resume/i })
    ).toHaveAttribute("href", profile.resumeFile);
  });
});
