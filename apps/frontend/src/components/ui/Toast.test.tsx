import { render, screen, waitFor } from '@testing-library/react';
import { Toast, toast } from './Toast';
import { ToastContainer } from 'react-toastify';

describe('Toast', () => {
  beforeEach(() => {
    render(<ToastContainer />);
  });

  it('shows success toast', async () => {
    toast.success('Operation successful');

    await waitFor(() => {
      expect(screen.getByText('Operation successful')).toBeInTheDocument();
    });
  });

  it('shows error toast', async () => {
    toast.error('An error occurred');

    await waitFor(() => {
      expect(screen.getByText('An error occurred')).toBeInTheDocument();
    });
  });

  it('shows info toast', async () => {
    toast.info('Information message');

    await waitFor(() => {
      expect(screen.getByText('Information message')).toBeInTheDocument();
    });
  });

  it('shows warning toast', async () => {
    toast.warning('Warning message');

    await waitFor(() => {
      expect(screen.getByText('Warning message')).toBeInTheDocument();
    });
  });

  it('auto dismisses after timeout', async () => {
    toast.success('Auto dismiss message', { autoClose: 1000 });

    await waitFor(() => {
      expect(screen.getByText('Auto dismiss message')).toBeInTheDocument();
    });

    await waitFor(
      () => {
        expect(
          screen.queryByText('Auto dismiss message')
        ).not.toBeInTheDocument();
      },
      { timeout: 2000 }
    );
  });

  it('shows multiple toasts', async () => {
    toast.success('First message');
    toast.error('Second message');
    toast.info('Third message');

    await waitFor(() => {
      expect(screen.getByText('First message')).toBeInTheDocument();
      expect(screen.getByText('Second message')).toBeInTheDocument();
      expect(screen.getByText('Third message')).toBeInTheDocument();
    });
  });

  it('shows toast with custom position', async () => {
    toast.success('Top right message', { position: 'top-right' });

    await waitFor(() => {
      expect(screen.getByText('Top right message')).toBeInTheDocument();
    });
  });

  it('prevents auto close when autoClose is false', async () => {
    toast.success('Persistent message', { autoClose: false });

    await waitFor(() => {
      expect(screen.getByText('Persistent message')).toBeInTheDocument();
    });

    // Wait and verify it's still there
    await new Promise((resolve) => setTimeout(resolve, 2000));
    expect(screen.getByText('Persistent message')).toBeInTheDocument();
  });
});
