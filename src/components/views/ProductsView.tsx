import React from 'react';
import { PackagesView } from './PackagesView';
import { PageView } from '../../types/navigation';

export interface ProductsViewProps {
  onNavigate: (view: PageView) => void;
}

export const ProductsView: React.FC<ProductsViewProps> = (props) => {
  return <PackagesView {...props} />;
};

export default ProductsView;
