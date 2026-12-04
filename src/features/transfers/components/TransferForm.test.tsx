import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TransferForm } from './TransferForm';

const formatLocalISO = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

describe('TransferForm', () => {
  const getFutureDateISO = (): string => {
    const future = new Date();
    future.setDate(future.getDate() + 5);
    return formatLocalISO(future);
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

  it('submits immediate transfer payload when amount is within available balance', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn().mockResolvedValueOnce(undefined);
    const today = formatLocalISO(new Date());

    render(
      <TransferForm
        onSubmit={onSubmit}
        onCancel={jest.fn()}
        isSubmitting={false}
        submitError={null}
        availableBalance={500}
        balanceCurrency="USD"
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

  it('rejects same-day transfer when amount exceeds available balance', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn();

    render(
      <TransferForm
        onSubmit={onSubmit}
        onCancel={jest.fn()}
        isSubmitting={false}
        submitError={null}
        availableBalance={500}
        balanceCurrency="USD"
      />
    );

    await user.type(screen.getByLabelText(/documento del destinatario/i), '987654');
    await user.type(screen.getByLabelText(/monto/i), '800');
    await user.click(screen.getByRole('button', { name: /realizar transferencia/i }));

    expect(onSubmit).not.toHaveBeenCalled();
    expect(
      screen.getByText(/para transferencias del mismo día, el monto no puede superar tu saldo disponible/i)
    ).toBeInTheDocument();
  });

  it('allows amount exceeding available balance when transfer is scheduled for a future date', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn().mockResolvedValueOnce(undefined);
    const futureDate = getFutureDateISO();

    render(
      <TransferForm
        onSubmit={onSubmit}
        onCancel={jest.fn()}
        isSubmitting={false}
        submitError={null}
        availableBalance={500}
        balanceCurrency="USD"
      />
    );

    await user.type(screen.getByLabelText(/documento del destinatario/i), '987654');
    await user.type(screen.getByLabelText(/monto/i), '800');
    fireEvent.change(screen.getByLabelText(/fecha de transferencia/i), {
      target: { value: futureDate },
    });

    expect(
      screen.getByText(new RegExp(`transferencia programada para el ${futureDate}`, 'i'))
    ).toBeInTheDocument();
    expect(
      screen.getByText(/el monto supera tu saldo actual, pero está permitido al ser una transferencia programada/i)
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /programar transferencia/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        payeerDocument: '987654',
        value: 800,
        currency: 'USD',
        transferDate: futureDate,
      });
    });
  });
});
