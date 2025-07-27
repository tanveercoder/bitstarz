import type { Provider } from "../../types/providerType";

interface ProviderCardProps {
  provider: Provider;
}

const GameStudioCard: React.FC<ProviderCardProps> = ({ provider }) => (
  <div className="box-border inline-block flex-none leading-none p-[10px] relative w-1/5">
    <a
      href={provider.link}
      className="rounded-[10px] flex flex-col overflow-hidden text-center no-underline w-full"
    >
      <div className="items-center bg-[hsla(0,0%,100%,.1)] flex justify-center text-center aspect-[2/1]">
        <img
          alt={`${provider.name} games`}
          className="max-h-[80%] max-w-[80%] transition-transform duration-200 ease-out hover:scale-120 h-auto align-middle"
          data-src={provider.logo}
          src={provider.logo}
          loading="lazy" // Use the standard loading attribute for lazy loading
        />
      </div>
    </a>
  </div>
);

export default GameStudioCard;
