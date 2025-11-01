import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { CookieService } from 'ngx-cookie-service';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;
  let cookieService: jasmine.SpyObj<CookieService>;

  beforeEach(() => {
    const cookieSpy = jasmine.createSpyObj('CookieService', ['set', 'get', 'check', 'delete']);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, RouterTestingModule],
      providers: [
        AuthService,
        { provide: CookieService, useValue: cookieSpy }
      ]
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
    cookieService = TestBed.inject(CookieService) as jasmine.SpyObj<CookieService>;
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should login and store cookies', () => {
    const mockResponse = { token: 'test-token', user: { email: 'test@test.com' } };

    service.login('test@test.com', 'password').subscribe(res => {
      expect(res).toEqual(mockResponse);
      expect(cookieService.set).toHaveBeenCalledWith('auth_token', 'test-token');
      expect(cookieService.set).toHaveBeenCalledWith('user_email', 'test@test.com');
    });

    const req = httpMock.expectOne('/api/login');
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should check authentication', () => {
    cookieService.check.and.returnValue(true);
    expect(service.isAuthenticated()).toBe(true);

    cookieService.check.and.returnValue(false);
    expect(service.isAuthenticated()).toBe(false);
  });

  it('should get user email', () => {
    cookieService.get.and.returnValue('test@test.com');
    expect(service.getUserEmail()).toBe('test@test.com');

    cookieService.get.and.returnValue('');
    expect(service.getUserEmail()).toBe(null);
  });

  it('should logout and clear cookies', () => {
    service.logout();
    expect(cookieService.delete).toHaveBeenCalledWith('auth_token');
    expect(cookieService.delete).toHaveBeenCalledWith('user_email');
  });
});
