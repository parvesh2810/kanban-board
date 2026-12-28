interface Window {
  Liferay?: {
    ThemeDisplay?: {
      getCompanyId?: () => string | number;
      getScopeGroupId?: () => string | number;
      getUserId?: () => string | number;
    };
  };
}
