import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import '../i18n';
import { switchLanguage } from '../i18n';
import { PrepStudio } from '../pages/PrepStudio';

describe('PrepStudio UX — Single Compressed JPG Toggle & Queue Order', () => {
  beforeEach(async () => {
    await switchLanguage('en');
    URL.createObjectURL = vi.fn(() => 'blob:mock-preview');
    URL.revokeObjectURL = vi.fn();
  });

  it('enables Single Compressed JPG for a single PNG or JPG and disables with helper note for 0, multi-file, or PDF queues', () => {
    render(
      <MemoryRouter initialEntries={['/prep-studio']}>
        <PrepStudio />
      </MemoryRouter>,
    );

    const fileInput = screen.getByLabelText(/Choose files/i) as HTMLInputElement;
    const singleJpgBtn = screen.getByRole('button', { name: /Single Compressed JPG/i });

    // 0 files -> disabled with inline helper note
    expect(singleJpgBtn).toBeDisabled();
    expect(screen.getByText(/Single JPG is available when 1 image is queued/i)).toBeInTheDocument();

    // Upload 1 PNG -> Single Compressed JPG MUST be enabled & clickable (even on MeeSeva default preset)
    const pngFile = new File(['mock-png'], 'aadhaar.png', { type: 'image/png' });
    fireEvent.change(fileInput, { target: { files: [pngFile] } });

    expect(singleJpgBtn).toBeEnabled();
    expect(screen.queryByText(/Single JPG is available when 1 image is queued/i)).not.toBeInTheDocument();
    fireEvent.click(singleJpgBtn);
    expect(singleJpgBtn).toHaveAttribute('aria-pressed', 'true');

    // Add a second JPG -> Single Compressed JPG disables cleanly and falls back to Merged PDF
    const jpgFile = new File(['mock-jpg'], 'ssc-memo.jpg', { type: 'image/jpeg' });
    fireEvent.change(fileInput, { target: { files: [jpgFile] } });

    expect(singleJpgBtn).toBeDisabled();
    expect(screen.getByText(/Single JPG is available when 1 image is queued/i)).toBeInTheDocument();

    // Clear all, upload 1 PDF -> Single Compressed JPG stays disabled
    fireEvent.click(screen.getByRole('button', { name: /Clear all/i }));
    const pdfFile = new File(['%PDF-1.7'], 'income.pdf', { type: 'application/pdf' });
    fireEvent.change(fileInput, { target: { files: [pdfFile] } });

    expect(singleJpgBtn).toBeDisabled();
    expect(screen.getByText(/Single JPG is available when 1 image is queued/i)).toBeInTheDocument();
  });
});
