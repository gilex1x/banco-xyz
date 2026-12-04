import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TransferForm } from './TransferForm';

describe('TransferForm', () => {
  const getFutureDateISO = (): string => {
    const future = new Date();
    future.setDate(future.getDate() + 5);
    return future.toISOString().split('T')[0];
  };

  it('validates required fields before submitting', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn();

    render(
      <TransferForm
        onSubmit={onSubmit}
        onCancel={jest.fn()}
        isSubmitting={false}
        submitError={null}
      />
    );

    await user.click(screen.getByRole('button', { name: /realizar transferencia/i }));

    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByText(/ingresa el documento del destinatario/i)).toBeInTheDocument();
    expect(screen.getByText(/ingresa un monto válido/i)).toBeInTheDocument();
  });

  it('submits immediate transfer payload', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn().mockResolvedValueOnce(undefined);
    const today = new Date().toISOString().split('T')[0];

    render(
      <TransferForm
        onSubmit={onSubmit}
        onCancel={jest.fn()}
        isSubmitting={false}
        submitError={null}
      />
    );

    await user.type(screen.getByLabelText(/documento del destinatario/i), '987654');
    await user.type(screen.getByLabelText(/monto/i), '150');
    await user.click(screen.getByRole('button', { name: /realizar transferencia/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        payeerDocument: '987654',
        value: 150,
        currency: 'USD',
        transferDate: today,
      });
    });
  });

  it('supports scheduling a transfer for a future date', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn().mockResolvedValueOnce(undefined);
    const futureDate = getFutureDateISO();

    render(
      <TransferForm
        onSubmit={onSubmit}
        onCancel={jest.fn()}
        isSubmitting={false}
        submitError={null}
      />
    );

    await user.type(screen.getByLabelText(/documento del destinatario/i), '987654');
    await user.type(screen.getByLabelText(/monto/i), '300');
    fireEvent.change(screen.getByLabelText(/fecha de transferencia/i), {
      target: { value: futureDate },
    });

    expect(
      screen.getByText(new RegExp(`transferencia programada para el ${futureDate}`, 'i'))
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /programar transferencia/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        payeerDocument: '987654',
        value: 300,
        currency: 'USD',
        transferDate: futureDate,
      });
    });
  });
});
