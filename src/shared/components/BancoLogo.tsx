import { BuildingLibraryIcon } from '@heroicons/react/24/outline';

interface BancoLogoProps {
  compact?: boolean;
}

/**
 * Brand header mark styled after the Acme dashboard logo.
 */
export const BancoLogo = ({ compact = false }: BancoLogoProps) => {
  return (
    <div className="flex flex-row items-center gap-2 leading-none text-white">
      <BuildingLibraryIcon className="h-9 w-9 shrink-0" aria-hidden="true" />
      <p className={`font-display font-bold ${compact ? 'text-2xl' : 'text-[34px]'}`}>
        BancoXYZ
      </p>
    </div>
  );
};
