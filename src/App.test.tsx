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

function mockDeviceViewport(mode: "mobile" | "desktop") {
  Object.defineProperty(window, "innerWidth", {
    writable: true,
    configurable: true,
    value: mode === "mobile" ? 390 : 1280,
  });

  window.matchMedia = vi.fn().mockImplementation((query: string) => {
    const isNarrowMatch =
      mode === "mobile" && query.includes("max-width: 767px");
    const isCoarseMatch =
      mode === "mobile" && query.includes("pointer: coarse");
    return {
      matches: isNarrowMatch || isCoarseMatch,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    } as MediaQueryList;
  });
}

describe("Mobile Story View (auto-detected on mobile devices)", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("renders closed passport cover initially and opens into identity & capabilities spread", async () => {
    mockDeviceViewport("mobile");
    vi.useFakeTimers();
    render(<App />);
    expect(screen.getByText(/Advaya Verma,/i)).toBeInTheDocument();

    const openBtn = screen.getByRole("button", {
      name: /Open Advaya Verma Portfolio Passport/i,
    });
    act(() => {
      fireEvent.click(openBtn);
    });
    await act(async () => {
      vi.advanceTimersByTime(1100);
    });

    expect(screen.getByText("ADVAYA VERMA PASSPORT")).toBeInTheDocument();
    expect(screen.getByText(profile.name)).toBeInTheDocument();

    for (const category of Object.keys(skills)) {
      expect(screen.getByText(category)).toBeInTheDocument();
    }

    // Navigating back from identity returns cleanly to the closed passport cover
    act(() => {
      fireEvent.click(
        screen.getByRole("button", { name: /^Previous chapter$/i })
      );
    });
    await act(async () => {
      vi.advanceTimersByTime(900);
    });

    expect(
      screen.getByRole("button", {
        name: /Open Advaya Verma Portfolio Passport/i,
      })
    ).toBeInTheDocument();
  });

  it("opens full skill details and full bio modal from identity spread", () => {
    mockDeviceViewport("mobile");
    render(<App />);
    const tabs = screen.getAllByRole("tab");
    fireEvent.click(tabs[1]!);

    fireEvent.click(screen.getByText("Data Engineering"));
    for (const item of skills["Data Engineering"]) {
      expect(screen.getByText(item)).toBeInTheDocument();
    }

    fireEvent.click(
      screen.getByRole("button", { name: /Close detail dialog/i })
    );
    fireEvent.click(screen.getByRole("button", { name: /Read bio/i }));
    expect(screen.getByText(profile.summary)).toBeInTheDocument();
  });

  it("displays flagship archway and opens full project case study modal", () => {
    mockDeviceViewport("mobile");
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

  it("renders all 10 projects, 3 certifications, experience, education, and resume in Full Archive view", () => {
    mockDeviceViewport("mobile");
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

  it("renders all 13 stamps on spreads and summary MRZ footer", () => {
    mockDeviceViewport("mobile");
    render(<App />);
    const tabs = screen.getAllByRole("tab");

    fireEvent.click(tabs[5]!);
    expect(
      screen.getByText(/Interactive 3D Radiator Springs portfolio/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/OCI 2025 Certified Generative AI Professional/i)
    ).toBeInTheDocument();

    fireEvent.click(tabs[7]!);
    expect(screen.getByText(/13 \/ 13 STAMPS COLLECTED/i)).toBeInTheDocument();
  });

  it("renders light astrolabe contact outro with exact profile links", () => {
    mockDeviceViewport("mobile");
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

describe("Desktop Widescreen Portfolio (auto-detected on laptop/PC)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders dedicated multi-section widescreen layout with intact portfolio data and light contact section", () => {
    mockDeviceViewport("desktop");
    render(<App />);

    // Hero & Passport Identity
    expect(
      screen.getByRole("heading", { level: 1, name: profile.name })
    ).toBeInTheDocument();
    expect(screen.getByText(profile.summary)).toBeInTheDocument();

    // All 6 skill domains visible in ledger
    for (const category of Object.keys(skills)) {
      expect(screen.getByText(category)).toBeInTheDocument();
    }

    // All 10 projects & 3 certifications visible in Stamp Grid (including 3D Portfolio)
    for (const project of projects) {
      expect(screen.getAllByText(project.title).length).toBeGreaterThan(0);
    }
    expect(
      screen.getByRole("link", {
        name: /3D Developer Portfolio — Interactive Radiator Springs World GitHub/i,
      })
    ).toHaveAttribute("href", "https://github.com/Advayaverma/3D-Portfolio");
    expect(
      screen.getByRole("link", {
        name: /3D Developer Portfolio — Interactive Radiator Springs World Live Demo/i,
      })
    ).toHaveAttribute(
      "href",
      "https://portfolio-gamma-five-ywz9lit5wr.vercel.app/"
    );
    for (const cert of certifications) {
      expect(screen.getByText(cert.title)).toBeInTheDocument();
    }

    // Track record (Experience + Education)
    expect(screen.getByText(experience[0]!.role)).toBeInTheDocument();
    for (const course of education[0]!.coursework) {
      expect(screen.getByText(course)).toBeInTheDocument();
    }

    // Light contact section & resume links
    expect(screen.getByText(profile.email)).toBeInTheDocument();
    expect(screen.getByText(profile.phone)).toBeInTheDocument();
  });

  it("switches flagship preview on archway selection, filters stamps, and allows switching to Story View", () => {
    mockDeviceViewport("desktop");
    render(<App />);

    // Click #2 GraphMind highlight pill
    fireEvent.click(screen.getByRole("button", { name: /#2 GraphMind/i }));
    expect(screen.getByText(/FLAGSHIP #2/i)).toBeInTheDocument();

    // Filter stamps to Certifications (3)
    fireEvent.click(
      screen.getByRole("button", { name: /Certifications \(3\)/i })
    );
    expect(
      screen.getByText(certifications[0]!.title)
    ).toBeInTheDocument();

    // Switch manually to Passport Story view and back
    fireEvent.click(screen.getByRole("button", { name: /^Passport Story$/i }));
    expect(screen.getByText(/Advaya Verma,/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Desktop view/i }));
    expect(
      screen.getByRole("heading", { level: 1, name: profile.name })
    ).toBeInTheDocument();
  });

  it("activates Stamps in the top nav bar when scrolling through a tall Stamps section", () => {
    mockDeviceViewport("desktop");

    const rafSpy = vi
      .spyOn(window, "requestAnimationFrame")
      .mockImplementation((cb: FrameRequestCallback) => {
        cb(0);
        return 1;
      });

    try {
      render(<App />);

      const sectionTops: Record<string, number> = {
        about: -2600,
        highlights: -1800,
        skills: -1000,
        projects: 100,
        experience: 2500,
        contact: 3200,
      };

      for (const [id, top] of Object.entries(sectionTops)) {
        const el = document.getElementById(id);
        expect(el).not.toBeNull();
        if (el) {
          el.getBoundingClientRect = () =>
            ({
              top,
              bottom: top + (id === "projects" ? 2400 : 600),
              left: 0,
              right: 1200,
              width: 1200,
              height: id === "projects" ? 2400 : 600,
              x: 0,
              y: top,
              toJSON: () => ({}),
            }) as DOMRect;
        }
      }

      fireEvent.scroll(window);

      const stampsNavBtn = screen.getByRole("button", { name: /Stamps 4/i });
      expect(stampsNavBtn.className).toContain("bg-[#161616]");
    } finally {
      rafSpy.mockRestore();
    }
  });
});
