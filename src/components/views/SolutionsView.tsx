import React from 'react';
import { ServicesView } from './ServicesView';
import { PageView } from '../../types/navigation';

export interface SolutionsViewProps {
  onNavigate: (view: PageView) => void;
}

export const SolutionsView: React.FC<SolutionsViewProps> = (props) => {
  return <ServicesView {...props} />;
};

export default SolutionsView;
