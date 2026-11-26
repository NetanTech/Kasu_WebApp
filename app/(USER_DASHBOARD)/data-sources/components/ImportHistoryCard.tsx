const ImportHistoryCard = () => (
  <section className="flex min-h-[345px] w-full flex-col gap-2.5 rounded-xl border border-grey-50 bg-white p-6">
    <div className="flex w-full flex-col gap-6">
      <h6 className="heading-5 text-black">Import history</h6>
      <p className="body-medium-regular tracking-[-0.32px] text-grey-300">
        No imports yet. Upload a file to get started.
      </p>
    </div>
  </section>
);

export default ImportHistoryCard;
