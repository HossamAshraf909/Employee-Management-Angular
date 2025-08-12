export interface IAddEmployee {
  name: string;
  props: Array<{
    propName: string;
    isRequired: boolean;
    propValues: Array<
    string | number | Date | null
    >;
  } | null>;
}
