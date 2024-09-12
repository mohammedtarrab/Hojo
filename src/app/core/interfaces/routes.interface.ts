import { permissionsValues } from "../constants/permissions";

export interface RoutChild{
  name: string;
  url: string;
  icon: string;
  needed_permission?: permissionsValues[];
  hasPermission?: boolean;
}
export interface parentRoute{
  name: string;
  url: string;
  needed_permission?: permissionsValues;
  children: RoutChild[];
  hasPermission?: boolean;
}

