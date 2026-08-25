namespace BlazorPortfolio.Components.Portfolio;

public sealed record SkillCategory(string Name, IReadOnlyList<string> Skills);

public sealed record SummaryArea(string Title, string Description);

public sealed record ExperienceHighlight(string Title, IReadOnlyList<string> Accomplishments);

public sealed record ProjectItem(
    string Name,
    string Date,
    string Summary,
    string Context,
    IReadOnlyList<string> Responsibilities,
    IReadOnlyList<string> Deliverables,
    IReadOnlyList<string> Technologies);

public sealed record ServiceItem(string Title, string Description);

public sealed record ContactItem(string Label, string Value, string Link);
