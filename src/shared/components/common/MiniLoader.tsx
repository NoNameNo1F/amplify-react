import { Spinner } from '@/shared/components/ui/shadcn-io/spinner';
function MiniLoaderPage({ text = "" }) {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <Spinner />
      {text && <span className="ml-2 text-base">{text}</span>}
    </div>
  );
}

export default MiniLoaderPage;
