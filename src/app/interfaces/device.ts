export interface Device {
  id: string;
  name: string;
  data?: Record<string, string> | null;
}
