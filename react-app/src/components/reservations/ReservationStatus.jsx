import Badge from '../ui/Badge.jsx';

export default function ReservationStatus({ status }) {
  return <Badge value={status}>{status?.replace('_', ' ')}</Badge>;
}

