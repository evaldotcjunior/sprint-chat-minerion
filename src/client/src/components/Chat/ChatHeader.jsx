import { TrendingUp } from 'lucide-react';
import { TeamSelector } from '../ui/TeamSelector';

/**
 * Chat header with Minerion branding
 */
export const ChatHeader = ({ selectedTeam, onTeamChange }) => {
  return (
    <header className="bg-minerion-dark-tertiary border-b border-minerion-dark-secondary px-6 py-4 flex items-center justify-between">
      <div className="flex items-center space-x-3">
        {/* Minerion Icon */}
        <img
          src="/iconMinerion.png"
          alt="Minerion"
          className="w-10 h-10 rounded-lg"
        />

        {/* Title */}
        <div>
          <h1 className="text-lg font-bold text-white flex items-center space-x-2">
            <span>Sprint Assistant</span>
            <TrendingUp className="w-5 h-5 text-minerion-lime" />
          </h1>
          <p className="text-xs text-gray-400">Consulte dados de sprints em tempo real</p>
        </div>
      </div>

      {/* Team Selector and Status */}
      <div className="flex items-center space-x-4">
        {/* Team Selector */}
        <TeamSelector selectedTeam={selectedTeam} onTeamChange={onTeamChange} />

        {/* Status indicator */}
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-xs text-gray-400">Online</span>
        </div>
      </div>
    </header>
  );
};
