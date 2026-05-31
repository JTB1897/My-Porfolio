namespace BlazorPortfolio.Components.Portfolio;

public sealed record SkillItem(string Name, int Level);

public sealed record EducationItem(string School, string Year, string Details);

public sealed record ExperienceItem(string Company, string Period, IReadOnlyList<string> Responsibilities);

public sealed record ProjectItem(string Name, string Type, string Description);

public sealed record ServiceItem(string Title, string Description);

public sealed record ContactItem(string Label, string Value, string Link);
