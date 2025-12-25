export type ControlType =
  | "switch"
  | "temperature"
  | "valve"
  | "alarm"
  | "garage";

export type FilterType = "all" | "area" | "type" | "az";

export interface Control {
  id: string;
  name: string;
  type: ControlType;
  icon: string;
  area?: string;
  status: 0 | 1;
  value?: number;
  minValue?: number;
  maxValue?: number;
}

export interface ScenarioControl extends Control {
  scenarioId: string;
  order: number;
  delay: number;
}
