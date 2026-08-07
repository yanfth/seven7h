import './StatCard.css';

const StatCard = ({ title, value, icon: Icon, trend }) => {
  return (
    <div className="stat-card glass">
      <div className="stat-header">
        <h3 className="stat-title">{title}</h3>
        <div className="stat-icon-wrapper">
          <Icon size={20} className="stat-icon" />
        </div>
      </div>
      <div className="stat-value">{value}</div>
      {trend && (
        <div className={`stat-trend ${trend.type === 'up' ? 'text-success' : 'text-danger'}`}>
          {trend.value}
        </div>
      )}
    </div>
  );
};

export default StatCard;
