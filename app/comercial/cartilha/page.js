import PageHeader from '@/components/PageHeader';
import DataTable from '@/components/DataTable';
import { cartilhaClientes } from '@/data/data';
export default function Page(){return <><PageHeader eyebrow="Módulo" title="Cartilha Clientes" description="Resumo de perfil, ticket médio, frequência e próximos passos comerciais."/><DataTable columns={[{ key: 'cliente', label: 'Cliente' },{ key: 'segmento', label: 'Segmento' },{ key: 'nivel', label: 'Nível', type: 'badge' },{ key: 'ticketMedio', label: 'Ticket Médio', type: 'currency' },{ key: 'ultimaCompra', label: 'Última Compra', type: 'date' },{ key: 'frequenciaCompra', label: 'Frequência' },{ key: 'produtoInteresse', label: 'Produto de Interesse' }]} rows={cartilhaClientes}/></>;}
