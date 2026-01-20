export type ShipmentStatus = 'booked' | 'picked_up' | 'in_transit' | 'out_for_delivery' | 'delivered' | 'exception';

const LABELS: Record<ShipmentStatus, string> = {
  booked: 'Booked',
  picked_up: 'Picked up',
  in_transit: 'In transit',
  out_for_delivery: 'Out for delivery',
  delivered: 'Delivered',
  exception: 'Exception',
};

/** Status pill used in Daymoor Track, the partner portal and the driver app's web views. */
export function ShipmentStatusBadge({ status }: { status: ShipmentStatus }) {
  return <span className={`dm-status dm-status--${status.replace(/_/g, '-')}`}>{LABELS[status]}</span>;
}
