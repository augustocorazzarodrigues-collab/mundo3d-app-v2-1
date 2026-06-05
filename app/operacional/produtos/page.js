import PageHeader from '@/components/PageHeader';
import DataTable from '@/components/DataTable';
import { produtos } from '@/data/data';
export default function Page(){return <><PageHeader eyebrow="Módulo" title="Produtos" description="Cadastro técnico de produtos para produção, pedidos e precificação."/><DataTable columns={[{ key: 'sku', label: 'SKU' },{ key: 'produto', label: 'Produto' },{ key: 'categoria', label: 'Categoria' },{ key: 'material', label: 'Material' },{ key: 'peso', label: 'Peso (g)' },{ key: 'tempo', label: 'Tempo (h)' },{ key: 'custoMaterial', label: 'Custo Material', type: 'currency' },{ key: 'precoBase', label: 'Preço Base', type: 'currency' },{ key: 'status', label: 'Status', type: 'badge' }]} rows={produtos}/></>;}
