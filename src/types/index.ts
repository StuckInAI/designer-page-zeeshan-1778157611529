export type ButtonCategory = {
  id: string;
  label: string;
  icon: string;
  count: number;
  description: string;
};

export type ButtonComponent = {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  tags: string[];
  jsxCode: string;
  cssCode: string;
};

export type Comment = {
  id: string;
  componentId: string;
  author: string;
  text: string;
  timestamp: number;
};
