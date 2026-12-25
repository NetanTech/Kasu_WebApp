import Button from "@/app/components/ui/Button";
import DataSourceCard from "./DataSourceCard";

type VoiceTextNotesCardProps = {
  live?: boolean;
  onTypeNote?: () => void;
};

const VoiceTextNotesCard = ({ live = false, onTypeNote }: VoiceTextNotesCardProps) => {
  if (!live) {
    return (
      <DataSourceCard
        title="Voice and text notes"
        status="coming-soon"
        description="Say or type “sold 2 bags of rice for 160,000”."
      />
    );
  }

  return (
    <DataSourceCard
      title="Text notes"
      status="available"
      description="Type a sentence such as “sold 2 bags of rice for 160000”. Voice capture is not connected yet."
      action={
        <Button size="sm" variant="primary" onClick={onTypeNote}>
          Type a note
        </Button>
      }
    />
  );
};

export default VoiceTextNotesCard;
