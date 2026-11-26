

const RestockHighlight = ({ text, sub } : { text: string, sub: string }) => {
  return (
    <div className="w-full rounded-lg border border-blue-50 bg-blue-50 p-4 flex flex-col">
      <p className="body-medium-regular tracking-[-0.32px] text-grey-500">
        {text}
      </p>
      <p className="text-grey-300 body-xsmall-regular">{ sub }</p>
    </div>
  );
};

export default RestockHighlight;
