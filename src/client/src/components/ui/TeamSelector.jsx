import { Users, Wrench } from 'lucide-react';

/**
 * Team selector component - allows switching between dev and support teams
 */
export const TeamSelector = ({ selectedTeam, onTeamChange }) => {
  const teams = [
    {
      id: 'dev',
      name: 'Desenvolvimento',
      icon: Users,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/50'
    },
    {
      id: 'support',
      name: 'Sustentação',
      icon: Wrench,
      color: 'text-orange-400',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500/50'
    }
  ];

  return (
    <div className="flex items-center space-x-2">
      {teams.map((team) => {
        const Icon = team.icon;
        const isSelected = selectedTeam === team.id;

        return (
          <button
            key={team.id}
            onClick={() => onTeamChange(team.id)}
            className={`
              flex items-center space-x-2 px-3 py-1.5 rounded-lg border transition-all duration-200
              ${isSelected
                ? `${team.bgColor} ${team.borderColor} ${team.color}`
                : 'bg-minerion-dark-secondary/50 border-minerion-dark-secondary text-gray-400 hover:text-gray-300'
              }
            `}
            title={`Time de ${team.name}`}
          >
            <Icon className="w-4 h-4" />
            <span className="text-xs font-medium">{team.name}</span>
          </button>
        );
      })}
    </div>
  );
};
