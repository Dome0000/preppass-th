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

  it('renders italic markers and nested bold+italic used in Bio and Chem items', () => {
    const { container } = render(
      <RichText text="แบคทีเรีย *E. coli* และ ***cis*-but-2-ene**" />,
    );
    const ems = Array.from(container.querySelectorAll('em')).map((el) => el.textContent);
    expect(ems).toEqual(['E. coli', 'cis']);
    expect(container.querySelector('strong em')?.textContent).toBe('cis');
    expect(container.textContent).not.toContain('*');
  });

  it('does NOT misparse English currency amounts with multiple $ signs as KaTeX math', async () => {
    const { container } = render(
      <RichText text="• Price: $38 per adult | $26 for students. Discount: $240 − $30 = $210" />,
    );
    await new Promise((r) => setTimeout(r, 80));
    expect(container.querySelector('.katex')).toBeNull();
    expect(container.textContent).toContain('$38 per adult | $26 for students');
    expect(container.textContent).toContain('$240 − $30 = $210');
  });

  it('does NOT misparse quoted or hyphenated currency amounts as KaTeX math', async () => {
    const { container } = render(
      <RichText
        text={
          'ระวังคำว่า "both students receive $30 off" เทียบกับ "$30 off per pair" และช่วงราคา ($10–$20) หรือ $38-$26'
        }
      />,
    );
    await new Promise((r) => setTimeout(r, 80));
    expect(container.querySelector('.katex')).toBeNull();
    expect(container.textContent).toContain('"both students receive $30 off"');
    expect(container.textContent).toContain('"$30 off per pair"');
    expect(container.textContent).toContain('($10–$20)');
    expect(container.textContent).toContain('$38-$26');
  });

  it('does NOT turn asterisks inside LaTeX into italic before KaTeX resolves', () => {
    const { container, unmount } = render(<RichText text="ค่า $x^* + y^*$ และ *italic*" />);
    const ems = Array.from(container.querySelectorAll('em')).map((el) => el.textContent);
    expect(ems).toEqual(['italic']);
    unmount();
  });
});
