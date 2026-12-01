
export default function TeamMembers({ teams }) {
  return (
    <div className="team-members">
      <h3>Team Members</h3>

      {teams.map((team) => (
        <div className="team-section" key={team.id}>
          <div className="team-section-header">
            <h4>{team.name}</h4>
            <span>{team.members.length} Members</span>
          </div>

          <div className="team-members-list">
            {team.members.map((member) => (
              <div className="team-person" key={member.id}>
                <div className="team-person-info">
                  {member.avatar_url ? (
                    <img
                      src={member.avatar_url}
                      alt={member.name}
                    />
                  ) : (
                    <div className="member-avatar-placeholder">
                      {member.name.charAt(0)}
                    </div>
                  )}

                  <div>
                    <h5>{member.name}</h5>
                    <span>{member.role_in_team}</span>
                  </div>
                </div>

                {member.is_leader && (
                  <span className="team-leader">Leader</span>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
