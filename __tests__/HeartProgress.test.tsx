import { render, screen } from '@testing-library/react';
import HeartProgress from '../components/HeartProgress';

describe('HeartProgress', () => {
  it('should render progress indicator', () => {
    render(<HeartProgress current={3} total={7} />);
    expect(screen.getByText('3 / 7')).toBeInTheDocument();
  });

  it('should have correct aria attributes', () => {
    render(<HeartProgress current={5} total={10} />);
    const progressBar = screen.getByRole('progressbar');
    expect(progressBar).toHaveAttribute('aria-valuenow', '5');
    expect(progressBar).toHaveAttribute('aria-valuemax', '10');
  });
});
