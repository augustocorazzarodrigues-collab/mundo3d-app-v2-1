import PageHeader from '@/components/PageHeader';
import DataTable from '@/components/DataTable';
import { prospeccoes } from '@/data/data';
export default function Page(){return <><PageHeader eyebrow="Módulo" title="Prospecções" description="Pipeline comercial com leads, estágio, probabilidade e próximos passos."/><DataTable columns={[{ key: 'data', label: 'Data', type: 'date' },{ key: 'empresaLead', label: 'Lead' },{ key: 'canal', label: 'Canal' },{ key: 'interesse', label: 'Interesse' },{ key: 'etapa', label: 'Etapa', type: 'badge' },{ key: 'probabilidade', label: 'Probabilidade', type: 'percent' },{ key: 'responsavel', label: 'Responsável' }]} rows={prospeccoes}/></>;}
