import { Loader } from 'lucide-react';

function LoadingIcon() {
  return (
    <div className="flex items-center justify-center">
      <Loader className="size-12 animate-spin text-secondary" />
    </div>
  );
}

export default LoadingIcon;
