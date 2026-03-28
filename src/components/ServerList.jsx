import ServerCard from 
// Recibimos la prop 'datos' que nos envió App.jsx
'./ServerCard';

export default function ServerList({ datos }) {
  return (
    <div className="server-list">
      {datos.map((servidor) => (
        <ServerCard 
          key={servidor.id}
          info={servidor}
        />
      ))}
    </div>
  );
}