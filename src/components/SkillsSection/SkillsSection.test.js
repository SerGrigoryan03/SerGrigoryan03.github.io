import { render, screen, within } from '@testing-library/react';
import SkillsSection from './SkillsSection';
import { skillGroups } from '../../data/portfolio';

test('renders the README skill groups in the skills section', () => {
  render(<SkillsSection groups={skillGroups} />);
  const skills = within(screen.getByRole('region', { name: 'My toolkit' }));
  expect(skills.getAllByRole('term')).toHaveLength(skillGroups.length);
  expect(skills.getAllByRole('definition')).toHaveLength(skillGroups.length);
  skillGroups.forEach(group => {
    expect(skills.getByText(group.title)).toBeInTheDocument();
    expect(skills.getByText(group.items.join(' · '))).toBeInTheDocument();
  });
});
