// This is the maximum size of one request. A seat is only held after confirmation.
export function partyLimit(id) {
  return ['84014485','82414139','81825942'].includes(id) ? 9 : 10;
}
