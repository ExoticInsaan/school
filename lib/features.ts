// Switch features on or off here. Hidden features keep their code and database
// tables, so turning one back on is a one-word change (false -> true).
export const FEATURES: {
  fees: boolean;
  attendance: boolean;
  teachers: boolean;
  parentPortal: boolean;
} = {
  fees: false,
  attendance: false,
  teachers: false,
  parentPortal: false,
};
