import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { RoleSelectorSection } from '../src/sections/RoleSelectorSection';
import { HeroSection } from '../src/sections/HeroSection';
import { ResumeCenterSection } from '../src/sections/ResumeCenterSection';
import { ContactSection } from '../src/sections/ContactSection';
import { SqlPlaygroundLab } from '../src/components/labs/SqlPlaygroundLab';
import { NetworkingLab } from '../src/components/labs/NetworkingLab';
import { projects } from '../src/data/projects';
import { profile } from '../src/data/profile';

describe('Portfolio Content & Role Integrity', () => {
  it('never uses "Junior Software Developer" or "Junior Software Engineer" titles', () => {
    expect(profile.headline.toLowerCase()).not.toContain('junior');
    expect(profile.heroGreeting.toLowerCase()).not.toContain('junior');
    expect(profile.heroSummary.toLowerCase()).not.toContain('junior');
  });

  it('contains all three verified projects from the resumes', () => {
    const slugs = projects.map((p) => p.slug);
    expect(slugs).toContain('daya-creatives');
    expect(slugs).toContain('spc-solar-technology');
    expect(slugs).toContain('dry-fruit-house');
  });

  it('renders the candidate portrait and IT Support & Networking tags in the Hero', () => {
    render(
      <MemoryRouter>
        <HeroSection />
      </MemoryRouter>
    );
    const portrait = screen.getByRole('img', { name: /Portrait of Vinoth Kumar S/i });
    expect(portrait).toHaveAttribute('src', '/images/vinoth-portrait.jpg');
    expect(screen.getByText('IT Support & Troubleshooting')).toBeInTheDocument();
    expect(screen.getByText('TCP/IP & Networking')).toBeInTheDocument();
  });
});

describe('Recruiter Role Selector', () => {
  it('defaults to Full Stack Developer and switches tracks dynamically', async () => {
    render(
      <MemoryRouter>
        <RoleSelectorSection />
      </MemoryRouter>
    );

    expect(screen.getByText(/Tailored Summary — Full Stack Developer/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /IT Support & Networking/i }));
    expect(
      await screen.findByText(/Tailored Summary — IT Support & Networking/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Matched to IT Support & Networking Resume/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /Data Analytics & Automation/i }));
    expect(
      await screen.findByText(/Tailored Summary — Data Analytics & Automation/i)
    ).toBeInTheDocument();
  });
});

describe('Resume Center', () => {
  it('renders both original resume cards with download and preview actions', () => {
    render(<ResumeCenterSection />);

    expect(screen.getByText('Software Development Resume')).toBeInTheDocument();
    expect(screen.getByText('IT Support & Networking Resume')).toBeInTheDocument();
    expect(screen.queryByText(/Junior Software/i)).not.toBeInTheDocument();

    const downloadLinks = screen.getAllByRole('link', { name: /Download PDF/i });
    expect(downloadLinks).toHaveLength(2);
    expect(downloadLinks[0]).toHaveAttribute(
      'href',
      '/resumes/Vinoth_Kumar_S_Full_Stack_Developer_Resume.pdf'
    );
    expect(downloadLinks[1]).toHaveAttribute(
      'href',
      '/resumes/Vinoth_Kumar_S_IT_Support_Networking_Resume.pdf'
    );
  });
});

describe('Interactive Technical Labs', () => {
  it('runs read-only SQL preset queries safely in the SQL Playground', () => {
    render(<SqlPlaygroundLab />);
    fireEvent.click(screen.getByRole('button', { name: /Low Stock/i }));
    fireEvent.click(screen.getByRole('button', { name: /Run Query/i }));

    expect(screen.getByText('DFH-DAT-500')).toBeInTheDocument();
    expect(screen.queryByText('DFH-ALM-500')).not.toBeInTheDocument();
  });

  it('allows inspecting OSI layers and IT support triage in the Networking Lab', () => {
    render(<NetworkingLab />);
    fireEvent.click(screen.getByRole('button', { name: /Network Layer/i }));
    expect(screen.getByText(/Layer 3 — Network/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /IP ping succeeds/i }));
    expect(screen.getByText(/Layer 7 \(DNS Resolution\)/i)).toBeInTheDocument();
  });
});

describe('Contact Form Validation', () => {
  it('validates required fields and shows accessible errors before submission', () => {
    render(<ContactSection />);
    fireEvent.click(screen.getByRole('button', { name: /Send Enquiry/i }));

    expect(screen.getByText(/Please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/Please include a brief message/i)).toBeInTheDocument();
  });
});
