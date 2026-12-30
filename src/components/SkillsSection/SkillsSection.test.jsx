import { render, screen, within } from '@testing-library/react';
import SkillsSection from './SkillsSection';
import { skillGroups } from '../../data/portfolio';

test('renders the README skill groups in the skills section', () => {
  render(<SkillsSection groups={skillGroups} />);
  const skills = within(screen.getByRole('region', { name: 'My toolkit' }));
  const terms = skills.getAllByRole('term');
  const definitions = skills.getAllByRole('definition');
  expect(terms).toHaveLength(skillGroups.length);
  expect(definitions).toHaveLength(skillGroups.length);
  skillGroups.forEach((group, index) => {
    expect(terms[index]).toHaveTextContent(group.title);
    expect(definitions[index]).toHaveTextContent(group.items.join(' · '));
  });
});
