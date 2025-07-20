export interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{value: number; name: string}>;
  label?: string;
  unit?: string;
}

// Common chart data types
export interface ChartDataPoint {
  name: string;
  value: number;
  [key: string]: string | number;
}

export interface ChartData {
  [key: string]: number | string;
}

// Common form data types
export interface FormData {
  [key: string]: string | number | boolean;
}

// Common calculation result types
export interface CalculationResult {
  value: number;
  unit: string;
  formula?: string;
  steps?: string[];
}

// Common physics calculation types
export interface PhysicsCalculation {
  result: number;
  unit: string;
  formula: string;
  variables: Record<string, number>;
}

// Common tooltip payload type
export interface TooltipPayload {
  value: number;
  name: string;
  payload?: ChartDataPoint;
  [key: string]: unknown;
}

// Common event handler types
export interface InputChangeEvent {
  target: {
    value: string;
    name: string;
  };
}

// Common validation types
export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

// Common unit conversion types
export interface UnitConversion {
  from: string;
  to: string;
  value: number;
  result: number;
}

// Common tooltip props for physics calculators
export interface PhysicsTooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
    name?: string;
    payload?: ChartDataPoint;
  }>;
  label?: string;
}

// Common select change event type
export interface SelectChangeEvent {
  target: {
    value: string;
    name: string;
  };
}

// Common map function parameter type
export interface MapFunctionParams {
  [key: string]: unknown;
}

// Common unused parameter type
export interface UnusedParameter {
  [key: string]: unknown;
}
