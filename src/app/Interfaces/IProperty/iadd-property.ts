export interface IAddProperty {
  type: string; 
  name: string;
  isRequired: boolean;
  values: Array<string | number | Date | null>; 
}