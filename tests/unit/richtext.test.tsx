import { describe, expect, it } from 'vitest';
import { render, waitFor } from '@testing-library/react';
import { RichText } from '@/components/exam/RichText';

describe('RichText', () => {
  it('renders bold and inline code markers used in content', () => {
    const { container } = render(
      <RichText text="เครื่องหมาย `?` และ **ด้านบน (Top View)** ในข้อความ" />,
    );
    expect(container.querySelector('strong')?.textContent).toBe('ด้านบน (Top View)');
    expect(container.querySelector('code')?.textContent).toBe('?');
    expect(container.textContent).not.toContain('**');
    expect(container.textContent).not.toContain('`');
  });

  it('renders KaTeX inside a bold span', async () => {
    const { container } = render(
      <RichText text={'หมุน **ทวนเข็มนาฬิกา $90^\\circ$** ครับ'} />,
    );
    await waitFor(() => expect(container.querySelector('strong .katex')).toBeTruthy());
    expect(container.querySelector('strong')?.textContent).toContain('90');
  });
});
