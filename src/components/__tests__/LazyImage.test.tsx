import React from 'react';
import { render } from '@testing-library/react';
import { LazyImage } from '../ui/LazyImage';

// Mock Next.js Image component
jest.mock('next/image', () => ({
  __esModule: true,
  default: ({
    priority: _priority,
    fill: _fill,
    quality: _quality,
    placeholder: _placeholder,
    blurDataURL: _blurDataURL,
    ...imgProps
  }: React.ImgHTMLAttributes<HTMLImageElement> & {
    priority?: boolean;
    fill?: boolean;
    quality?: number;
    placeholder?: string;
    blurDataURL?: string;
  }) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...imgProps} />;
  },
}));

// Mock IntersectionObserver
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  takeRecords() {
    return [];
  }
  unobserve() {}
} as unknown as typeof IntersectionObserver;

describe('LazyImage Component', () => {
  it('renders component with correct structure', () => {
    const { container } = render(
      <LazyImage
        src="/test-image.jpg"
        alt="Test image"
        width={400}
        height={300}
        priority
      />
    );
    
    expect(container.firstChild).toBeInTheDocument();
  });

  it('shows loading placeholder initially', () => {
    const { container } = render(
      <LazyImage
        src="/test-image.jpg"
        alt="Test image"
        width={400}
        height={300}
      />
    );
    
    const placeholder = container.querySelector('.animate-pulse');
    expect(placeholder).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(
      <LazyImage
        src="/test-image.jpg"
        alt="Test image"
        width={400}
        height={300}
        className="custom-class"
      />
    );
    
    const wrapper = container.firstChild;
    expect(wrapper).toHaveClass('custom-class');
  });

  it('renders wrapper with correct dimensions', () => {
    const { container } = render(
      <LazyImage
        src="/test-image.jpg"
        alt="Priority image"
        width={400}
        height={300}
        priority
      />
    );
    
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper).toHaveStyle({ width: '400px', height: '300px' });
  });
});
